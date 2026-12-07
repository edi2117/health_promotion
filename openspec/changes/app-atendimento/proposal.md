# Proposal

## Why

A equipe da UBS precisa cadastrar quem ainda não tem o app e atender a fila da própria unidade. Esse trabalho estava descrito junto com o app do paciente e com a gestão.

## What Changes

- Separa a estação de atendimento.
- O profissional cria o paciente na própria unidade, sem senha, e pode enviar convite.
- A busca por CPF fica restrita à unidade. Fora dela a resposta é “já cadastrado”, sem a outra ficha.
- A fila, o prontuário e a conduta ficam nesta aplicação. Prescrição medicamentosa continua só com medicina.

## Capabilities

### New Capabilities

- `cadastro-equipe`: o profissional cria, edita, convida e inativa o paciente da própria unidade.
- `fila`: a fila da equipe ou microárea, sem alterar a sessão do app do paciente.
- `conduta`: evolução e prescrição dentro da competência do papel derivado do CBO.

### Modified Capabilities

- (nenhuma — `openspec/specs/` está vazio)

## Impact

- Cliente Next.js da estação, rota `/pacientes/novo` e a ficha do prontuário.
- API recusa paciente de outra unidade e recusa criação de profissional nesta aplicação.
- Convite só liga a conta se o e-mail e o CPF coincidirem com a ficha.
