# Spec Delta

## Purpose

O administrador de papel `gestao` cadastra quem atende, escolhendo um CBO da tabela fechada. O papel de acesso e o conselho saem do código.

## ADDED Requirements

### Requirement: Só gestao cria profissional
O sistema SHALL permitir criar, editar, inativar e reativar profissional clínico apenas ao papel `gestao`. Criar SHALL gerar usuário `profissional` em `convite_pendente`. Inativar MUST bloquear o login e MUST conservar a ficha.

#### Scenario: Vigilância tenta criar profissional
- **WHEN** um administrador `vigilancia` envia a criação de um profissional
- **THEN** o sistema recusa a criação

### Requirement: CBO fechado define papel e conselho
O CBO SHALL ser um código do catálogo TISS CABERGS de junho de 2021. Código ausente ou texto livre MUST ser recusado. O sistema SHALL derivar o papel e o conselho do código: prefixos 2251, 2252 e 2253 para `medicina` e CRM; 223505, 322205 e 322230 para `enfermagem` e COREN; prefixo 2232 para `odontologia` e CRO; 223605 e 223905 para `apoio` e CREFITO; 223810 para `apoio` e CRFa; 251510 para `apoio` e CRP; 223710 para `apoio` e CRN.

#### Scenario: Médico de família
- **WHEN** o administrador escolhe o CBO 225130
- **THEN** o profissional nasce com papel `medicina` e conselho CRM

#### Scenario: Código fora da lista
- **WHEN** o administrador envia um código que não está no catálogo
- **THEN** o sistema recusa o cadastro

### Requirement: Serviço social fora do formulário
O formulário MUST NOT oferecer o papel `servico_social` enquanto o catálogo não tiver fonte para esse código.

#### Scenario: Abrir o formulário
- **WHEN** o administrador abre o cadastro de profissional
- **THEN** serviço social não aparece entre as opções
