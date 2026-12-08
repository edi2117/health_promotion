import { randomInt, randomUUID } from "node:crypto";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { ErroHttp } from "../auth/erro.ts";
import type { Dependencias } from "../auth/guard.ts";
import { exigirGestao } from "../auth/guard.ts";
import { derivarCbo } from "./cbo.ts";

const ALFABETO = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";

type Corpo = {
  nome: string;
  email: string;
  cbo: string;
  numeroConselho: string;
  ufConselho: string;
  unidade: string;
  equipe: string;
  microarea: string;
};

export type EsquemaCorpo = {
  safeParse(
    valor: unknown,
  ):
    | { success: true; data: Corpo }
    | { success: false; error: { issues: { message?: string }[] } };
};

export function senhaTemporaria(): string {
  let senha = "";
  for (let i = 0; i < 16; i += 1) {
    senha += ALFABETO[randomInt(ALFABETO.length)];
  }
  return senha;
}

const importarModulo = new Function(
  "especificador",
  "return import(especificador)",
) as (especificador: string) => Promise<{ corpoProfissional: EsquemaCorpo }>;

export function carregarCorpoProfissional(diretorio: string): Promise<EsquemaCorpo> {
  const arquivo = path.resolve(diretorio, "../../../../packages/contracts/src/profissional.ts");
  return importarModulo(pathToFileURL(arquivo).href).then(
    (modulo) => modulo.corpoProfissional,
  );
}

export async function criarProfissional(
  pedido: { autorizacao?: string; corpo: unknown },
  deps: Dependencias,
  esquema: EsquemaCorpo,
) {
  const ator = await exigirGestao(pedido.autorizacao, deps);
  const lido = esquema.safeParse(pedido.corpo);
  if (!lido.success) {
    throw new ErroHttp(400, lido.error.issues[0]?.message ?? "Preencha Nome.");
  }
  const corpo = lido.data;
  const derivado = derivarCbo(corpo.cbo);
  if (!derivado) {
    throw new ErroHttp(400, "CBO fora do catálogo.");
  }

  const email = corpo.email.toLowerCase();
  const repetido = await deps.pool.query<{ tipo: string }>(
    "select tipo from usuario where lower(email) = $1",
    [email],
  );
  if (repetido.rows[0]) {
    throw new ErroHttp(409, `E-mail já cadastrado como ${repetido.rows[0].tipo}.`);
  }
  const conselhoRepetido = await deps.pool.query(
    `select id from profissional
     where conselho = $1 and uf_conselho = $2 and numero_conselho = $3`,
    [derivado.conselho, corpo.ufConselho, corpo.numeroConselho],
  );
  if ((conselhoRepetido.rowCount ?? 0) > 0) {
    throw new ErroHttp(409, "Número de conselho já cadastrado.");
  }

  const senha = senhaTemporaria();
  let loginId: string;
  try {
    const criado = await deps.portas.criarUsuario({
      username: email,
      email,
      nome: corpo.nome,
      papel: derivado.papel,
      senha,
    });
    loginId = criado.id;
  } catch (erro) {
    if (erro instanceof ErroHttp) throw erro;
    throw new ErroHttp(502, "Não foi possível criar o login.");
  }

  const usuarioId = randomUUID();
  const profissionalId = randomUUID();
  const cliente = await deps.pool.connect();
  try {
    await cliente.query("begin");
    await cliente.query(
      `insert into usuario (id, keycloak_id, email, nome, tipo, situacao)
       values ($1, $2, $3, $4, 'profissional', 'convite_pendente')`,
      [usuarioId, loginId, email, corpo.nome],
    );
    await cliente.query(
      `insert into profissional (
         id, usuario_id, cbo, papel, conselho, numero_conselho, uf_conselho, unidade, equipe, microarea
       ) values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
      [
        profissionalId,
        usuarioId,
        corpo.cbo,
        derivado.papel,
        derivado.conselho,
        corpo.numeroConselho,
        corpo.ufConselho,
        corpo.unidade,
        corpo.equipe,
        corpo.microarea,
      ],
    );
    await cliente.query("commit");
  } catch {
    try {
      await cliente.query("rollback");
    } catch {
      // a transação já foi desfeita ou nem chegou a abrir
    }
    try {
      await deps.portas.apagarUsuario(loginId);
    } catch {
      // o 502 abaixo é a resposta mesmo se o apagar falhar
    }
    throw new ErroHttp(502, "Não foi possível criar o login.");
  } finally {
    cliente.release();
  }

  await deps.pool.query(
    `insert into auditoria (
       id, quando, autor_id, ficha, ficha_id, acao, campo, valor_anterior, valor_novo
     ) values ($1, now(), $2, 'profissional', $3, 'criar', null, null, null)`,
    [randomUUID(), ator.usuarioId, profissionalId],
  );

  return {
    id: profissionalId,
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
    situacao: "convite_pendente",
    senhaTemporaria: senha,
  };
}
