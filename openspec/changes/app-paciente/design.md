# Design

## Context

O app do paciente ainda não tem código. A spec funcional e a de cadastros já fecharam o comportamento. Ver `proposal.md` para o recorte. O cliente é Next.js, coluna estreita, instalável. A API NestJS é o único escritor.

## Goals / Non-Goals

**Goals:**

- Uma sessão, uma pessoa.
- Autocadastro e leitura do próprio cuidado pelas rotas do cliente.
- CPF como chave de encontro, validado só pelo dígito.

**Non-Goals:**

- Cadastro de profissional ou administrador.
- Fila, conduta e prescrição.
- Consulta à Receita Federal ou ao CNS nacional.

## Decisions

1. **Conta nasce com a ficha.** O autocadastro grava paciente e usuário `cidadao` na mesma chamada. Não há tela de usuário solta.
2. **CPF existente não é merge silencioso.** Ficha da equipe sem conta devolve a mensagem de convite. Conta ativa pede login. A API não devolve o prontuário nesse erro.
3. **Cartão é projeção.** CNS e unidade ficam fora do payload do cartão. O cadastro pode mostrar o CNS em leitura se ele existir.
4. **Prescrição, vacina aplicada e consulta confirmada são leitura.** O app só cria pedido de consulta e evento pessoal.

## Risks / Trade-offs

- [Pessoa esquece que a equipe já cadastrou] → a mensagem de convite não revela unidade nem dado clínico.
- [CPF digitado errado cria ficha órfã] → inativação fica com a equipe, na change `app-atendimento`. Este app não apaga.
