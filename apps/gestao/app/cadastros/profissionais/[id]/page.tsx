"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  atualizarProfissional,
  emitirSenhaTemporaria,
  listarCbos,
  obterCbo,
  obterProfissional,
  type CboItem,
  type CorpoProfissional,
} from "@todasaude/api-client";
import { esquecerToken } from "../sessao";
import { SEM_PERMISSAO, urlDaApiPublica, useSessao } from "../acesso";
import { corpoVazio, FormularioProfissional } from "../formulario";

export default function EditarProfissional() {
  const parametros = useParams<{ id: string }>();
  const id = parametros.id;
  const { sessao } = useSessao();
  const [valor, setValor] = useState<CorpoProfissional>(corpoVazio);
  const [cbos, setCbos] = useState<CboItem[]>([]);
  const [papel, setPapel] = useState("");
  const [conselho, setConselho] = useState("");
  const [situacao, setSituacao] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [negado, setNegado] = useState(false);
  const [pronta, setPronta] = useState(false);
  const [senha, setSenha] = useState<string | null>(null);

  useEffect(() => {
    if (sessao.estado !== "token") return;
    let ativo = true;
    void Promise.all([
      listarCbos(urlDaApiPublica(), sessao.token),
      obterProfissional(urlDaApiPublica(), sessao.token, id),
    ]).then(([catalogo, ficha]) => {
      if (!ativo) return;
      if (!catalogo.ok || !ficha.ok) {
        const falha = !ficha.ok ? ficha : catalogo;
        if (!falha.ok && falha.status === 401) {
          esquecerToken();
          setErro("Sessão inválida.");
        }
        else if (!falha.ok && falha.status === 403) setNegado(true);
        else if (!falha.ok) setErro(falha.mensagem);
        return;
      }
      setCbos(catalogo.corpo);
      setValor({
        nome: ficha.corpo.nome,
        email: ficha.corpo.email,
        cbo: ficha.corpo.cbo,
        numeroConselho: ficha.corpo.numeroConselho,
        ufConselho: ficha.corpo.ufConselho,
        unidade: ficha.corpo.unidade,
        equipe: ficha.corpo.equipe,
        microarea: ficha.corpo.microarea,
      });
      setPapel(ficha.corpo.papel);
      setConselho(ficha.corpo.conselho);
      setSituacao(ficha.corpo.situacao);
      setPronta(true);
    });
    return () => {
      ativo = false;
    };
  }, [sessao, id]);

  useEffect(() => {
    if (sessao.estado !== "token" || !pronta || !valor.cbo) return;
    let ativo = true;
    void obterCbo(urlDaApiPublica(), sessao.token, valor.cbo).then((resposta) => {
      if (!ativo) return;
      if (!resposta.ok) {
        setPapel("");
        setConselho("");
        if (resposta.status === 401) {
          esquecerToken();
          setErro("Sessão inválida.");
        }
        else if (resposta.status === 403) setNegado(true);
        else setErro(resposta.mensagem);
        return;
      }
      setPapel(resposta.corpo.papel);
      setConselho(resposta.corpo.conselho);
    });
    return () => {
      ativo = false;
    };
  }, [sessao, pronta, valor.cbo]);

  async function salvar() {
    if (sessao.estado !== "token") return;
    setErro(null);
    const resposta = await atualizarProfissional(urlDaApiPublica(), sessao.token, id, valor);
    if (!resposta.ok) {
      if (resposta.status === 401) {
        esquecerToken();
        setErro("Sessão inválida.");
      }
      else if (resposta.status === 403) setNegado(true);
      else setErro(resposta.mensagem);
      return;
    }
    setSituacao(resposta.corpo.situacao);
    setPapel(resposta.corpo.papel);
    setConselho(resposta.corpo.conselho);
  }

  async function novaSenha() {
    if (sessao.estado !== "token") return;
    setErro(null);
    const resposta = await emitirSenhaTemporaria(urlDaApiPublica(), sessao.token, id);
    if (!resposta.ok) {
      if (resposta.status === 401) {
        esquecerToken();
        setErro("Sessão inválida.");
      }
      else if (resposta.status === 403) setNegado(true);
      else setErro(resposta.mensagem);
      return;
    }
    setSenha(resposta.corpo.senhaTemporaria);
  }

  if (sessao.estado === "falha") return <p>Sessão inválida.</p>;
  if (negado) return <p>{SEM_PERMISSAO}</p>;
  if (sessao.estado !== "token" || !pronta) {
    if (erro) return <p>{erro}</p>;
    return <p>Consultando a API…</p>;
  }

  return (
    <main>
      <h1>{valor.nome}</h1>
      {senha ? (
        <>
          <p>{senha}</p>
          <p>Esta senha não aparece de novo.</p>
          <p>http://localhost:3012/entrar</p>
        </>
      ) : null}
      <FormularioProfissional
        valor={valor}
        cbos={cbos}
        papel={papel}
        conselho={conselho}
        situacao={situacao}
        erro={erro}
        aoMudar={setValor}
        aoSalvar={() => void salvar()}
        textoSalvar="Salvar"
      />
      {situacao === "convite_pendente" ? (
        <p>
          <button type="button" onClick={() => void novaSenha()}>
            Nova senha temporária
          </button>
        </p>
      ) : null}
    </main>
  );
}
