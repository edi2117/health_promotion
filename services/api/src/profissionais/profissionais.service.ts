import { randomUUID } from "node:crypto";
import type { Pool } from "pg";
import { ErroHttp } from "../auth/erro.ts";
import type { Dependencias } from "../auth/guard.ts";
import { exigirGestao } from "../auth/guard.ts";
import { derivarCbo } from "./cbo.ts";
import { senhaTemporaria, type EsquemaCorpo } from "./criar.ts";

export type Ficha = {
  id: string;
  nome: string;
  email: string;
  cbo: string;
  papel: string;
  conselho: string;
  numeroConselho: string;
  ufConselho: string;
  unidade: string;
  equipe: string;
  microarea: string;
  situacao: string;
};

type Linha = {
  id: string;
  nome: string;
  email: string;
  cbo: string;
  papel: string;
  conselho: string;
  numero_conselho: string;
  uf_conselho: string;
  unidade: string;
  equipe: string;
  microarea: string;
  situacao: string;
  usuario_id: string;
  keycloak_id: string;
};

type Mudanca = { campo: string; anterior: string; novo: string };

const CONSULTA = `
  select p.id, u.nome, u.email, p.cbo, p.papel, p.conselho, p.numero_conselho,
         p.uf_conselho, p.unidade, p.equipe, p.microarea, u.situacao,
         u.id as usuario_id, u.keycloak_id
  from profissional p
  join usuario u on u.id = p.usuario_id
`;

export async function listarProfissionais(
  autorizacao: string | undefined,
  deps: Dependencias,
): Promise<Ficha[]> {
  await exigirGestao(autorizacao, deps);
  const linhas = await deps.pool.query<Linha>(`${CONSULTA} order by u.nome, p.id`);
  return linhas.rows.map(fichaDe);
}

export async function obterProfissional(
  autorizacao: string | undefined,
  id: string,
  deps: Dependencias,
): Promise<Ficha> {
  await exigirGestao(autorizacao, deps);
  const linhas = await deps.pool.query<Linha>(`${CONSULTA} where p.id = $1`, [id]);
  const linha = linhas.rows[0];
  if (!linha) throw new ErroHttp(404, "Profissional não encontrado.");
  return fichaDe(linha);
}

export async function atualizarProfissional(
  pedido: { autorizacao?: string; id: string; corpo: unknown },
  deps: Dependencias,
  esquema: EsquemaCorpo,
): Promise<Ficha> {
  const ator = await exigirGestao(pedido.autorizacao, deps);
  const lido = esquema.safeParse(pedido.corpo);
  if (!lido.success) {
    throw new ErroHttp(400, lido.error.issues[0]?.message ?? "Preencha Nome.");
  }
  const corpo = lido.data;
  const derivado = derivarCbo(corpo.cbo);
  if (!derivado) throw new ErroHttp(400, "CBO fora do catálogo.");
  const email = corpo.email.toLowerCase();

  const cliente = await deps.pool.connect();
  let ficha: Ficha | undefined;
  let mudancas: Mudanca[] = [];
  try {
    await cliente.query("begin");
    const atual = await cliente.query<Linha>(`${CONSULTA} where p.id = $1 for update of p, u`, [
      pedido.id,
    ]);
    const linha = atual.rows[0];
    if (!linha) throw new ErroHttp(404, "Profissional não encontrado.");

    const repetido = await cliente.query<{ tipo: string }>(
      "select tipo from usuario where lower(email) = $1 and id <> $2",
      [email, linha.usuario_id],
    );
    if (repetido.rows[0]) {
      throw new ErroHttp(409, `E-mail já cadastrado como ${repetido.rows[0].tipo}.`);
    }
    const conselho = await cliente.query(
      `select id from profissional
       where conselho = $1 and uf_conselho = $2 and numero_conselho = $3 and id <> $4`,
      [derivado.conselho, corpo.ufConselho, corpo.numeroConselho, pedido.id],
    );
    if ((conselho.rowCount ?? 0) > 0) {
      throw new ErroHttp(409, "Número de conselho já cadastrado.");
    }

    await cliente.query("update usuario set nome = $1, email = $2 where id = $3", [
      corpo.nome,
      email,
      linha.usuario_id,
    ]);
    await cliente.query(
      `update profissional
       set cbo = $1, papel = $2, conselho = $3, numero_conselho = $4, uf_conselho = $5,
           unidade = $6, equipe = $7, microarea = $8
       where id = $9`,
      [
        corpo.cbo,
        derivado.papel,
        derivado.conselho,
        corpo.numeroConselho,
        corpo.ufConselho,
        corpo.unidade,
        corpo.equipe,
        corpo.microarea,
        pedido.id,
      ],
    );

    try {
      await deps.portas.atualizarLogin({
        id: linha.keycloak_id,
        email,
        username: email,
        papelAnterior: linha.papel,
        papelNovo: derivado.papel,
      });
    } catch (erro) {
      if (erro instanceof ErroHttp) throw erro;
      throw new ErroHttp(502, "Não foi possível atualizar o login.");
    }

    await cliente.query("commit");
    mudancas = diferencas(linha, corpo, derivado, email);
    ficha = {
      id: linha.id,
      nome: corpo.nome,
      email,
      cbo: corpo.cbo,
      papel: derivado.papel,
      conselho: derivado.conselho,
      numeroConselho: corpo.numeroConselho,
      ufConselho: corpo.ufConselho,
      unidade: corpo.unidade,
      equipe: corpo.equipe,
      microarea: corpo.microarea,
      situacao: linha.situacao,
    };
  } catch (erro) {
    try {
      await cliente.query("rollback");
    } catch {
      // a transação já foi desfeita ou nem chegou a abrir
    }
    if (erro instanceof ErroHttp) throw erro;
    if (restricao(erro) === "usuario_email_key") {
      const tipo = await deps.pool.query<{ tipo: string }>(
        "select tipo from usuario where lower(email) = $1",
        [email],
      );
      throw new ErroHttp(409, `E-mail já cadastrado como ${tipo.rows[0]?.tipo ?? "profissional"}.`);
    }
    if (typeof restricao(erro) === "string") {
      throw new ErroHttp(409, "Número de conselho já cadastrado.");
    }
    throw erro;
  } finally {
    cliente.release();
  }

  for (const mudanca of mudancas) {
    await gravarAuditoria(deps.pool, ator.usuarioId, pedido.id, mudanca.campo, mudanca.anterior, mudanca.novo);
  }
  return ficha;
}

export async function emitirSenhaTemporaria(
  pedido: { autorizacao?: string; id: string },
  deps: Dependencias,
): Promise<{ senhaTemporaria: string }> {
  const ator = await exigirGestao(pedido.autorizacao, deps);
  const linhas = await deps.pool.query<Linha>(`${CONSULTA} where p.id = $1`, [pedido.id]);
  const linha = linhas.rows[0];
  if (!linha) throw new ErroHttp(404, "Profissional não encontrado.");
  if (linha.situacao !== "convite_pendente") {
    throw new ErroHttp(409, "A senha já foi definida.");
  }
  const senha = senhaTemporaria();
  try {
    await deps.portas.definirSenhaTemporaria(linha.keycloak_id, senha);
  } catch (erro) {
    if (erro instanceof ErroHttp) throw erro;
    throw new ErroHttp(502, "Não foi possível atualizar o login.");
  }
  await gravarAuditoria(deps.pool, ator.usuarioId, linha.id, "senha_temporaria", null, null);
  return { senhaTemporaria: senha };
}

function fichaDe(linha: Linha): Ficha {
  return {
    id: linha.id,
    nome: linha.nome,
    email: linha.email,
    cbo: linha.cbo,
    papel: linha.papel,
    conselho: linha.conselho,
    numeroConselho: linha.numero_conselho,
    ufConselho: linha.uf_conselho,
    unidade: linha.unidade,
    equipe: linha.equipe,
    microarea: linha.microarea,
    situacao: linha.situacao,
  };
}

function diferencas(
  linha: Linha,
  corpo: {
    nome: string;
    cbo: string;
    numeroConselho: string;
    ufConselho: string;
    unidade: string;
    equipe: string;
    microarea: string;
  },
  derivado: { papel: string; conselho: string },
  email: string,
): Mudanca[] {
  const pares: [string, string, string][] = [
    ["nome", linha.nome, corpo.nome],
    ["email", linha.email, email],
    ["cbo", linha.cbo, corpo.cbo],
    ["papel", linha.papel, derivado.papel],
    ["conselho", linha.conselho, derivado.conselho],
    ["numeroConselho", linha.numero_conselho, corpo.numeroConselho],
    ["ufConselho", linha.uf_conselho, corpo.ufConselho],
    ["unidade", linha.unidade, corpo.unidade],
    ["equipe", linha.equipe, corpo.equipe],
    ["microarea", linha.microarea, corpo.microarea],
  ];
  return pares.flatMap(([campo, anterior, novo]) => (anterior === novo ? [] : [{ campo, anterior, novo }]));
}

async function gravarAuditoria(
  pool: Pool,
  autorId: string,
  fichaId: string,
  campo: string,
  anterior: string | null,
  novo: string | null,
) {
  await pool.query(
    `insert into auditoria (
       id, quando, autor_id, ficha, ficha_id, acao, campo, valor_anterior, valor_novo
     ) values ($1, now(), $2, 'profissional', $3, 'editar', $4, $5, $6)`,
    [randomUUID(), autorId, fichaId, campo, anterior, novo],
  );
}

function restricao(erro: unknown): string | undefined {
  if (typeof erro !== "object" || erro === null || !("code" in erro)) return undefined;
  if ((erro as { code?: string }).code !== "23505") return undefined;
  return (erro as { constraint?: string }).constraint;
}
