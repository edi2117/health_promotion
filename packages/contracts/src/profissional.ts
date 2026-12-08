import { z } from "zod";

const UFS = [
  "AC",
  "AL",
  "AM",
  "AP",
  "BA",
  "CE",
  "DF",
  "ES",
  "GO",
  "MA",
  "MG",
  "MS",
  "MT",
  "PA",
  "PB",
  "PE",
  "PI",
  "PR",
  "RJ",
  "RN",
  "RO",
  "RR",
  "RS",
  "SC",
  "SE",
  "SP",
  "TO",
] as const;

function texto(rotulo: string, maximo: number) {
  return z
    .string({
      required_error: `Preencha ${rotulo}.`,
      invalid_type_error: `Preencha ${rotulo}.`,
    })
    .trim()
    .min(1, `Preencha ${rotulo}.`)
    .max(maximo, `${rotulo} aceita no máximo ${maximo} caracteres.`);
}

export const corpoProfissional = z.object({
  nome: texto("Nome", 200),
  email: z
    .string({
      required_error: "Preencha E-mail.",
      invalid_type_error: "Preencha E-mail.",
    })
    .trim()
    .min(1, "Preencha E-mail.")
    .max(200, "E-mail aceita no máximo 200 caracteres.")
    .email("E-mail inválido."),
  cbo: z
    .string({
      required_error: "Preencha CBO.",
      invalid_type_error: "Preencha CBO.",
    })
    .regex(/^\d{6}$/, "CBO fora do catálogo."),
  numeroConselho: texto("Número do conselho", 20),
  ufConselho: z.enum(UFS, {
    errorMap: (issue) =>
      issue.code === "invalid_type"
        ? { message: "Preencha UF do conselho." }
        : { message: "UF do conselho inválida." },
  }),
  unidade: texto("Unidade", 120),
  equipe: texto("Equipe", 120),
  microarea: texto("Microárea", 120),
});

export type CorpoProfissional = z.infer<typeof corpoProfissional>;
