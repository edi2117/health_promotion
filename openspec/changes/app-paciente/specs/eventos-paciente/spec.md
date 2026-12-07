# Spec Delta

## Purpose

A pessoa registra os próprios compromissos sem misturá-los com as campanhas do município.

## ADDED Requirements

### Requirement: Evento pessoal separado da campanha
O app SHALL guardar o evento criado pela pessoa numa coleção distinta da campanha municipal. O evento da pessoa MUST NOT alterar vaga de campanha.

#### Scenario: Criar evento pessoal
- **WHEN** a pessoa registra um compromisso próprio
- **THEN** o compromisso aparece no bloco dela e não entra na lista de campanhas do município
