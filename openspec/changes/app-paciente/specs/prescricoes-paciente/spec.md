# Spec Delta

## Purpose

A pessoa lê o que a equipe assinou, sem marcar dose e sem renovar receita nesta aplicação.

## ADDED Requirements

### Requirement: Prescrição é lista
A aba de prescrições SHALL listar as prescrições assinadas para a pessoa autenticada. A aba MUST NOT oferecer marcação de dose nem renovação.

#### Scenario: Abrir a aba
- **WHEN** a pessoa abre as prescrições
- **THEN** o app mostra a lista e não oferece dose nem renovação
