# Spec Delta

## Purpose

Ter um workspace em que os três clientes sobem e a API é o único processo que grava paciente, profissional e administrador.

## ADDED Requirements

### Requirement: Workspace com os três clientes e a API
O repositório SHALL ser um workspace pnpm com `apps/paciente`, `apps/atendimento`, `apps/gestao`, `services/api`, `packages/contracts`, `packages/ui` e `packages/api-client`. Cada cliente MUST subir. Nenhum cliente MUST gravar direto no banco.

#### Scenario: Os quatro processos sobem
- **WHEN** o workspace é instalado e os três clientes e a API são iniciados
- **THEN** cada um responde e a API é o único processo com conexão de escrita ao PostgreSQL
