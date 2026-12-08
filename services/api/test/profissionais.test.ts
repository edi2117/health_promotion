import assert from "node:assert/strict";
import { test } from "node:test";
import { criarPool } from "../src/db/pool.ts";
import { migrar } from "../src/db/migrate.ts";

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
