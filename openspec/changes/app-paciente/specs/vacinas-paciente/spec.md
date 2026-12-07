# Spec Delta

## Purpose

A pessoa vê as vacinas já aplicadas e o calendário das próximas, sem registrar aplicação no lugar da equipe.

## ADDED Requirements

### Requirement: Calendário das próximas vacinas
O app SHALL listar as vacinas aplicadas e SHALL mostrar um calendário das próximas. A pessoa MUST NOT lançar a aplicação.

#### Scenario: Próxima vacina
- **WHEN** existe uma vacina prevista para a pessoa
- **THEN** o dia correspondente aparece no calendário das próximas
