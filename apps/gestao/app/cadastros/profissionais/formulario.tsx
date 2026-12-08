"use client";

import type { CboItem, CorpoProfissional } from "@todasaude/api-client";

export const UFS = [
  "AC", "AL", "AM", "AP", "BA", "CE", "DF", "ES", "GO", "MA", "MG", "MS", "MT",
  "PA", "PB", "PE", "PI", "PR", "RJ", "RN", "RO", "RR", "RS", "SC", "SE", "SP", "TO",
] as const;

export const corpoVazio: CorpoProfissional = {
  nome: "",
  email: "",
  cbo: "",
  numeroConselho: "",
  ufConselho: "",
  unidade: "",
  equipe: "",
  microarea: "",
};

const rotulos: { campo: keyof CorpoProfissional; rotulo: string }[] = [
  { campo: "nome", rotulo: "Nome" },
  { campo: "email", rotulo: "E-mail" },
  { campo: "numeroConselho", rotulo: "Número do conselho" },
  { campo: "unidade", rotulo: "Unidade" },
  { campo: "equipe", rotulo: "Equipe" },
  { campo: "microarea", rotulo: "Microárea" },
];

export function FormularioProfissional({
  valor,
  cbos,
  papel,
  conselho,
  situacao,
  erro,
  aoMudar,
  aoSalvar,
  textoSalvar,
}: {
  valor: CorpoProfissional;
  cbos: CboItem[];
  papel: string;
  conselho: string;
  situacao?: string;
  erro: string | null;
  aoMudar: (valor: CorpoProfissional) => void;
  aoSalvar: () => void;
  textoSalvar: string;
}) {
  function texto(campo: keyof CorpoProfissional, recebido: string) {
    aoMudar({ ...valor, [campo]: recebido });
  }

  return (
    <form
      onSubmit={(evento) => {
        evento.preventDefault();
        aoSalvar();
      }}
    >
      {rotulos.slice(0, 2).map((item) => (
        <Campo key={item.campo} rotulo={item.rotulo}>
          <input
            value={valor[item.campo]}
            onChange={(evento) => texto(item.campo, evento.target.value)}
          />
        </Campo>
      ))}
      <Campo rotulo="CBO">
        <select value={valor.cbo} onChange={(evento) => texto("cbo", evento.target.value)}>
          <option value="">Selecione</option>
          {cbos.map((cbo) => (
            <option key={cbo.codigo} value={cbo.codigo}>
              {cbo.codigo} — {cbo.descricao}
            </option>
          ))}
        </select>
      </Campo>
      <Campo rotulo="Número do conselho">
        <input
          value={valor.numeroConselho}
          onChange={(evento) => texto("numeroConselho", evento.target.value)}
        />
      </Campo>
      <Campo rotulo="UF do conselho">
        <select value={valor.ufConselho} onChange={(evento) => texto("ufConselho", evento.target.value)}>
          <option value="">Selecione</option>
          {UFS.map((uf) => (
            <option key={uf} value={uf}>
              {uf}
            </option>
          ))}
        </select>
      </Campo>
      {rotulos.slice(3).map((item) => (
        <Campo key={item.campo} rotulo={item.rotulo}>
          <input
            value={valor[item.campo]}
            onChange={(evento) => texto(item.campo, evento.target.value)}
          />
        </Campo>
      ))}
      <Campo rotulo="Papel">
        <input value={papel} readOnly />
      </Campo>
      <Campo rotulo="Conselho">
        <input value={conselho} readOnly />
      </Campo>
      {situacao !== undefined ? (
        <Campo rotulo="Situação">
          <input value={rotuloSituacao(situacao)} readOnly />
        </Campo>
      ) : null}
      {erro ? <p>{erro}</p> : null}
      <button type="submit">{textoSalvar}</button>
    </form>
  );
}

function Campo({ rotulo, children }: { rotulo: string; children: React.ReactNode }) {
  return (
    <label style={{ display: "block", marginBottom: 12 }}>
      <span style={{ display: "block", marginBottom: 4 }}>{rotulo}</span>
      {children}
    </label>
  );
}

export function rotuloSituacao(situacao: string) {
  if (situacao === "convite_pendente") return "Convite pendente";
  if (situacao === "ativo") return "Ativo";
  if (situacao === "bloqueado") return "Bloqueado";
  return situacao;
}
