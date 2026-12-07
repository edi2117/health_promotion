# Spec Delta

## Purpose

O painel e o mapa mostram o território agregado. A gestão não volta ao prontuário.

## ADDED Requirements

### Requirement: Agregado sem identificador
Painel e mapa SHALL expor taxas por território sem nome, CPF, CNS ou identificador de cidadão. A aplicação de gestão MUST NOT ter rota de paciente.

#### Scenario: Consulta de paciente na gestão
- **WHEN** um cliente de gestão pede a ficha de um paciente
- **THEN** o sistema recusa o pedido

#### Scenario: Clique no território
- **WHEN** o gestor seleciona um distrito no mapa
- **THEN** a resposta traz taxas e não traz nome de pessoa
