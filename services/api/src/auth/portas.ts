export type IdentidadeToken = {
  sub: string;
  email?: string;
  name?: string;
  preferredUsername?: string;
  realmRoles?: string[];
};

export type UsuarioAdmin = {
  email?: string;
  firstName?: string;
  lastName?: string;
  username?: string;
  realmRoles: string[];
};

export type PortasKeycloak = {
  verificarToken(token: string): Promise<IdentidadeToken | null>;
  lerUsuario(sub: string): Promise<UsuarioAdmin>;
};

export const POOL = "todasaude.pool";
export const PORTAS = "todasaude.portas";
