import { createRemoteJWKSet, jwtVerify, type JWTPayload } from "jose";
import { ErroHttp } from "./erro.ts";
import type { IdentidadeToken, PortasKeycloak, UsuarioAdmin } from "./portas";

export function portasDoAmbiente(
  env: NodeJS.ProcessEnv = process.env,
): PortasKeycloak {
  const url = env.KEYCLOAK_URL?.replace(/\/$/, "");
  const realm = env.KEYCLOAK_REALM;
  if (!url || !realm) {
    throw new Error("KEYCLOAK_URL ausente");
  }

  const jwks = createRemoteJWKSet(
    new URL(`${url}/realms/${realm}/protocol/openid-connect/certs`),
  );
  const emissor = `${url}/realms/${realm}`;

  return {
    async verificarToken(token) {
      try {
        const { payload } = await jwtVerify(token, jwks, { issuer: emissor });
        const sub = typeof payload.sub === "string" ? payload.sub : "";
        if (!sub) return null;
        return identidadeDoPayload(sub, payload);
      } catch {
        return null;
      }
    },
    lerUsuario(sub) {
      return lerUsuarioAdmin(url, realm, sub, env);
    },
  };
}

function identidadeDoPayload(sub: string, payload: JWTPayload): IdentidadeToken {
  const registro = payload as JWTPayload & {
    email?: unknown;
    name?: unknown;
    preferred_username?: unknown;
    realm_access?: unknown;
  };
  return {
    sub,
    email: texto(registro.email),
    name: texto(registro.name),
    preferredUsername: texto(registro.preferred_username),
    realmRoles: papeisDoPayload(registro.realm_access),
  };
}

function papeisDoPayload(acesso: unknown): string[] | undefined {
  if (!acesso || typeof acesso !== "object" || !("roles" in acesso)) return undefined;
  const roles = (acesso as { roles?: unknown }).roles;
  if (!Array.isArray(roles)) return undefined;
  return roles.filter((papel): papel is string => typeof papel === "string");
}

function texto(valor: unknown): string | undefined {
  return typeof valor === "string" ? valor : undefined;
}

async function lerUsuarioAdmin(
  url: string,
  realm: string,
  sub: string,
  env: NodeJS.ProcessEnv,
): Promise<UsuarioAdmin> {
  const acesso = await tokenDeAdmin(url, env);
  const usuario = (await pedirJson(
    `${url}/admin/realms/${realm}/users/${encodeURIComponent(sub)}`,
    acesso,
  )) as Record<string, unknown>;
  const papeis = (await pedirJson(
    `${url}/admin/realms/${realm}/users/${encodeURIComponent(sub)}/role-mappings/realm`,
    acesso,
  )) as { name?: unknown }[];
  return {
    email: texto(usuario.email),
    firstName: texto(usuario.firstName),
    lastName: texto(usuario.lastName),
    username: texto(usuario.username),
    realmRoles: Array.isArray(papeis)
      ? papeis.flatMap((papel) => (typeof papel?.name === "string" ? [papel.name] : []))
      : [],
  };
}

async function tokenDeAdmin(url: string, env: NodeJS.ProcessEnv): Promise<string> {
  const corpo = new URLSearchParams({
    grant_type: "password",
    client_id: "admin-cli",
    username: env.KEYCLOAK_ADMIN ?? "",
    password: env.KEYCLOAK_ADMIN_PASSWORD ?? "",
  });
  const resposta = await fetch(`${url}/realms/master/protocol/openid-connect/token`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: corpo,
  });
  if (!resposta.ok) {
    throw new ErroHttp(502, "Não foi possível confirmar o login.");
  }
  const json = (await resposta.json()) as { access_token?: unknown };
  if (typeof json.access_token !== "string") {
    throw new ErroHttp(502, "Não foi possível confirmar o login.");
  }
  return json.access_token;
}

async function pedirJson(url: string, acesso: string): Promise<unknown> {
  const resposta = await fetch(url, { headers: { authorization: `Bearer ${acesso}` } });
  if (!resposta.ok) {
    throw new ErroHttp(502, "Não foi possível confirmar o login.");
  }
  return (await resposta.json()) as Record<string, unknown> & { name?: string }[];
}
