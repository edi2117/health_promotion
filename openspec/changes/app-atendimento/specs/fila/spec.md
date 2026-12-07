# Spec Delta

## Purpose

A fila da equipe escolhe quem será atendido na estação, sem trocar a pessoa que está no app do paciente.

## ADDED Requirements

### Requirement: Fila é da equipe
A estação SHALL listar os pacientes da equipe ou microárea do profissional autenticado. Selecionar outro paciente na fila MUST NOT alterar a sessão do app do paciente.

#### Scenario: Troca na fila
- **WHEN** o profissional seleciona outro paciente na fila
- **THEN** a estação abre essa ficha e a conta do app do paciente continua na pessoa que estava autenticada
