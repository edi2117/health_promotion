import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { corpoProfissional, servicosCompartilhados } from "../../../packages/contracts/src/index.ts";
import { derivarCbo } from "../src/profissionais/cbo.ts";
import { criarPool } from "../src/db/pool.ts";
import { migrar } from "../src/db/migrate.ts";

const fichaValida = {
  nome: "Ana Souza",
  email: "ana@exemplo.com",
  cbo: "225130",
  numeroConselho: "12345",
  ufConselho: "RS",
  unidade: "UBS Centro",
  equipe: "Equipe 1",
  microarea: "01",
};

function urlDoTeste(): string {
  const bruta =
    process.env.DATABASE_URL ??
    "postgresql://todasaude:todasaude@postgres:5432/todasaude";
  return bruta.replace("@postgres:", "@127.0.0.1:");
}

test("semeia 83 CBOs e a segunda migração não duplica", async () => {
  const pool = criarPool(urlDoTeste());
  try {
    await migrar(pool);
    await migrar(pool);
    const contagem = await pool.query("select count(*)::int as n from cbo");
    assert.equal(Number(contagem.rows[0].n), 83);
    const versoes = await pool.query(
      "select count(*)::int as n from schema_migracao where nome = '001_profissional.sql'",
    );
    assert.equal(Number(versoes.rows[0].n), 1);
    const criadoEm = await pool.query(
      "select count(*)::int as n from information_schema.columns where table_name = 'usuario' and column_name = 'criado_em'",
    );
    assert.equal(Number(criadoEm.rows[0].n), 1);
    const valores = await pool.query(
      "select count(*)::int as n from information_schema.columns where table_name = 'auditoria' and column_name in ('valor_anterior', 'valor_novo')",
    );
    assert.equal(Number(valores.rows[0].n), 2);
    const sobra = await pool.query(
      "select to_regclass('public.schema_migrations') as nome",
    );
    assert.equal(sobra.rows[0].nome, null);
  } finally {
    await pool.end();
  }
});

test("recusa nome vazio e CBO que não tem seis dígitos", () => {
  const nomeVazio = corpoProfissional.safeParse({ ...fichaValida, nome: "   " });
  assert.equal(nomeVazio.success, false);
  if (!nomeVazio.success) {
    assert.equal(nomeVazio.error.issues[0]?.message, "Preencha Nome.");
  }

  for (const cbo of ["medico", "22513"]) {
    const fora = corpoProfissional.safeParse({ ...fichaValida, cbo });
    assert.equal(fora.success, false);
    if (!fora.success) {
      assert.equal(fora.error.issues[0]?.message, "CBO fora do catálogo.");
    }
  }
});

test("deriva 225130 como medicina e CRM e devolve nulo para código sem regra", () => {
  assert.deepEqual(derivarCbo("225130"), { papel: "medicina", conselho: "CRM" });
  assert.equal(derivarCbo("000000"), null);
});

test("descarta papel enviado pelo cliente e mantém os serviços compartilhados", () => {
  const corpo = corpoProfissional.parse({ ...fichaValida, papel: "apoio" });
  assert.equal("papel" in corpo, false);
  assert.equal(corpo.cbo, "225130");
  assert.ok(servicosCompartilhados.includes("postgres"));
});

test("todo código do CSV deriva um papel", () => {
  const linhas = readFileSync("cadastros/cbo-cabergs-tiss-2021.csv", "utf8")
    .split(/\r?\n/)
    .filter((linha) => linha.trim().length > 0)
    .slice(1);
  assert.equal(linhas.length, 83);
  for (const linha of linhas) {
    const codigo = linha.slice(0, linha.indexOf(",")).trim();
    assert.notEqual(derivarCbo(codigo), null, codigo);
  }
});
