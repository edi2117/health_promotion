# Spec Delta

## Purpose

A pessoa vê as próprias consultas, o calendário e pede uma nova consulta, que nasce pendente para a equipe.

## ADDED Requirements

### Requirement: Pedido de consulta nasce pendente
O app SHALL listar as consultas da pessoa, mostrar o calendário e oferecer um pedido. O pedido SHALL nascer com status Pendente. A pessoa MUST NOT confirmar a consulta no lugar da equipe.

#### Scenario: Novo pedido
- **WHEN** a pessoa envia um pedido de consulta
- **THEN** a consulta aparece na lista dela com status Pendente
