"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { listarProfissionais, type FichaProfissional } from "@todasaude/api-client";
import { esquecerToken } from "./sessao";
import { SEM_PERMISSAO, urlDaApiPublica, useSessao } from "./acesso";
import { rotuloSituacao } from "./formulario";

export default function PaginaProfissionais() {
  const { sessao } = useSessao();
  const [fichas, setFichas] = useState<FichaProfissional[] | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [negado, setNegado] = useState(false);

  useEffect(() => {
    if (sessao.estado !== "token") return;
    let ativo = true;
    void listarProfissionais(urlDaApiPublica(), sessao.token).then((resposta) => {
      if (!ativo) return;
      if (!resposta.ok) {
        if (resposta.status === 401) {
          esquecerToken();
          setErro("Sessão inválida.");
          return;
        }
        if (resposta.status === 403) setNegado(true);
        else setErro(resposta.mensagem);
        return;
      }
      setFichas(resposta.corpo);
    });
    return () => {
      ativo = false;
    };
  }, [sessao]);

  if (sessao.estado === "falha") return <p>Sessão inválida.</p>;
  if (negado) return <p>{SEM_PERMISSAO}</p>;
  if (sessao.estado !== "token" || fichas === null) {
    if (erro) return <p>{erro}</p>;
    return <p>Consultando a API…</p>;
  }

  return (
    <main>
      <h1>Profissionais</h1>
      <p>
        <Link href="/cadastros/profissionais/novo">Novo profissional</Link>
      </p>
      {erro ? <p>{erro}</p> : null}
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>E-mail</th>
            <th>CBO</th>
            <th>Papel</th>
            <th>Conselho</th>
            <th>Unidade</th>
            <th>Situação</th>
          </tr>
        </thead>
        <tbody>
          {fichas.map((ficha) => (
            <tr key={ficha.id}>
              <td>
                <Link href={`/cadastros/profissionais/${ficha.id}`}>{ficha.nome}</Link>
              </td>
              <td>{ficha.email}</td>
              <td>{ficha.cbo}</td>
              <td>{ficha.papel}</td>
              <td>{ficha.conselho}</td>
              <td>{ficha.unidade}</td>
              <td>{rotuloSituacao(ficha.situacao)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
