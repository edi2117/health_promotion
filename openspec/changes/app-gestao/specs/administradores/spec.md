# Spec Delta

## Purpose

O papel `gestao` abre as contas administrativas. Vigilância e gestão de unidade existem, e não cadastram pessoas.

## ADDED Requirements

### Requirement: Gestao cria administrador
O papel `gestao` SHALL criar administrador com um destes papéis: `gestao`, `vigilancia`, `gestao_unidade`. Administrador MUST NOT ter CBO nem conselho. O papel `gestao` MUST NOT editar o próprio papel, MUST NOT inativar a si mesmo, e o sistema MUST NOT inativar o último `gestao` ativo.

#### Scenario: Último gestor
- **WHEN** o único administrador `gestao` ativo tenta inativar a si mesmo
- **THEN** o sistema recusa a inativação

### Requirement: Vigilância e gestão de unidade não cadastram
`vigilancia` e `gestao_unidade` MUST NOT abrir as telas de cadastro de profissional, administrador ou usuário.

#### Scenario: Vigilância abre cadastros
- **WHEN** um administrador `vigilancia` pede a rota de cadastro de profissional
- **THEN** o sistema não abre a tela
