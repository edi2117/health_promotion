import { Body, Controller, Headers, HttpCode, HttpException, Inject, Post } from "@nestjs/common";
import type { Pool } from "pg";
import { ErroHttp } from "../auth/erro.ts";
import { POOL, PORTAS, type PortasKeycloak } from "../auth/portas.ts";
import { carregarCorpoProfissional, criarProfissional } from "./criar.ts";

@Controller()
export class ProfissionaisController {
  constructor(
    @Inject(POOL) private readonly pool: Pool,
    @Inject(PORTAS) private readonly portas: PortasKeycloak,
  ) {}

  @Post("profissionais")
  @HttpCode(201)
  async criar(@Body() corpo: unknown, @Headers("authorization") autorizacao?: string) {
    try {
      const esquema = await carregarCorpoProfissional(__dirname);
      return await criarProfissional(
        { autorizacao, corpo },
        { pool: this.pool, portas: this.portas },
        esquema,
      );
    } catch (erro) {
      if (erro instanceof ErroHttp) {
        throw new HttpException({ mensagem: erro.message }, erro.status);
      }
      throw erro;
    }
  }
}
