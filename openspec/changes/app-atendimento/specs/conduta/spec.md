# Spec Delta

## Purpose

A equipe registra a conduta na competência do papel. Prescrição medicamentosa fica com medicina. Técnico e auxiliar de enfermagem não assinam a conduta do enfermeiro.

## ADDED Requirements

### Requirement: Prescrição só para medicina
O sistema SHALL aceitar prescrição medicamentosa somente do papel `medicina`. Enfermagem, odontologia e apoio MUST NOT assinar prescrição medicamentosa.

#### Scenario: Enfermagem tenta prescrever
- **WHEN** um profissional de papel `enfermagem` envia uma prescrição medicamentosa
- **THEN** o sistema recusa a prescrição

### Requirement: Técnico não assina a conduta do enfermeiro
Profissional com CBO 322205 ou 322230 SHALL entrar com papel `enfermagem` e MUST NOT assinar a conduta reservada ao CBO 223505.

#### Scenario: Auxiliar assina conduta de enfermeiro
- **WHEN** um auxiliar de enfermagem tenta assinar a conduta do enfermeiro
- **THEN** o sistema recusa a assinatura

### Requirement: A estação não cria profissional
O atendimento MUST NOT criar, editar ou inativar profissional clínico nem administrador.

#### Scenario: Profissional abre cadastro de outro profissional
- **WHEN** um profissional autenticado na estação tenta criar outro profissional
- **THEN** o sistema recusa a criação
