# Spec Delta

## Purpose

Mostrar à pessoa o próprio cartão e deixar que ela corrija contato e histórico familiar, mantendo a condição clínica com a equipe.

## ADDED Requirements

### Requirement: Cartão sem CNS e sem unidade
O cartão SHALL mostrar foto, linha de cuidado, nome, idade, fase, programa e tipo sanguíneo. O cartão MUST NOT mostrar CNS nem unidade.

#### Scenario: Abertura do cartão
- **WHEN** a pessoa abre o início do app
- **THEN** o cartão mostra o tipo sanguíneo e omite CNS e unidade

### Requirement: Histórico familiar é da pessoa
A pessoa SHALL editar o histórico familiar. Condição de pressão, alergia e doenças crônicas MUST permanecer somente leitura, registradas pela equipe.

#### Scenario: Salvar histórico familiar
- **WHEN** a pessoa grava o histórico familiar
- **THEN** o valor volta na próxima abertura e a classificação do programa não muda
