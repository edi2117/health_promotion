import { urlDaApi } from "./index";

export type FichaProfissional = {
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

export type CorpoProfissional = {
  nome: string;
  email: string;
  cbo: string;
  numeroConselho: string;
  ufConselho: string;
  unidade: string;
  equipe: string;
  microarea: string;
};

export type CboItem = { codigo: string; descricao: string };
export type CboDerivado = CboItem & { papel: string; conselho: string };

export type Resposta<T> =
  | { ok: true; status: number; corpo: T }
  | { ok: false; status: number; mensagem: string };

async function pedir<T>(
  base: string,
  caminho: string,
  token: string,
  init?: { method?: string; corpo?: unknown },
): Promise<Resposta<T>> {
  let resposta: Response;
  try {
    resposta = await fetch(urlDaApi(base, caminho), {
      method: init?.method ?? "GET",
      headers: {
        authorization: `Bearer ${token}`,
        ...(init?.corpo !== undefined ? { "content-type": "application/json" } : {}),
      },
      body: init?.corpo !== undefined ? JSON.stringify(init.corpo) : undefined,
    });
  } catch {
    return { ok: false, status: 0, mensagem: "A API ainda não respondeu." };
  }
  const texto = await resposta.text();
  const json = texto ? (JSON.parse(texto) as unknown) : null;
  if (!resposta.ok) {
    const mensagem =
      json && typeof json === "object" && "mensagem" in json && typeof json.mensagem === "string"
        ? json.mensagem
        : "A API ainda não respondeu.";
    return { ok: false, status: resposta.status, mensagem };
  }
  return { ok: true, status: resposta.status, corpo: json as T };
}

export function listarProfissionais(base: string, token: string) {
  return pedir<FichaProfissional[]>(base, "/profissionais", token);
}

export function obterProfissional(base: string, token: string, id: string) {
  return pedir<FichaProfissional>(base, `/profissionais/${encodeURIComponent(id)}`, token);
}

export function criarProfissional(base: string, token: string, corpo: CorpoProfissional) {
  return pedir<FichaProfissional & { senhaTemporaria: string }>(base, "/profissionais", token, {
    method: "POST",
    corpo,
  });
}

export function atualizarProfissional(base: string, token: string, id: string, corpo: CorpoProfissional) {
  return pedir<FichaProfissional>(base, `/profissionais/${encodeURIComponent(id)}`, token, {
    method: "PATCH",
    corpo,
  });
}

export function emitirSenhaTemporaria(base: string, token: string, id: string) {
  return pedir<{ senhaTemporaria: string }>(
    base,
    `/profissionais/${encodeURIComponent(id)}/senha-temporaria`,
    token,
    { method: "POST" },
  );
}

export function listarCbos(base: string, token: string) {
  return pedir<CboItem[]>(base, "/cbos", token);
}

export function obterCbo(base: string, token: string, codigo: string) {
  return pedir<CboDerivado>(base, `/cbos/${encodeURIComponent(codigo)}`, token);
}
