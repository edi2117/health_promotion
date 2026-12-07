"use client";

import { useEffect, useState } from "react";

type Health = {
  ok: boolean;
  servicos: Record<string, boolean>;
};

export function Status() {
  const [health, setHealth] = useState<Health | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const api = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4010";

  useEffect(() => {
    fetch(`${api}/health`)
      .then((resposta) => {
        if (!resposta.ok) {
          throw new Error(String(resposta.status));
        }
        return resposta.json() as Promise<Health>;
      })
      .then(setHealth)
      .catch(() => setErro("A API ainda não respondeu."));
  }, [api]);

  if (erro) {
    return <p>{erro}</p>;
  }
  if (!health) {
    return <p>Consultando a API…</p>;
  }

  return (
    <ul>
      {Object.entries(health.servicos).map(([nome, ok]) => (
        <li key={nome}>
          {nome}: {ok ? "no ar" : "fora"}
        </li>
      ))}
    </ul>
  );
}
