# Spec Delta

## Purpose

Carregar a tabela TISS da CABERGS para que o cadastro de profissional não aceite código livre.

## ADDED Requirements

### Requirement: Catálogo com 83 códigos
O sistema SHALL carregar os códigos de `cadastros/cbo-cabergs-tiss-2021.csv`. O código 225130 MUST derivar papel `medicina` e conselho CRM. Um código ausente da lista MUST ser recusado.

#### Scenario: Código conhecido
- **WHEN** a base termina de carregar o CSV
- **THEN** ela contém 83 códigos e o 225130 resolve para medicina e CRM

#### Scenario: Código ausente
- **WHEN** um cadastro envia um código que não está no CSV
- **THEN** a API recusa
