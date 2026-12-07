# Spec Delta

## Purpose

O profissional da unidade cadastra o paciente que ainda não tem conta, acha quem já é da unidade e convida sem duplicar ficha.

## ADDED Requirements

### Requirement: Profissional cria paciente na própria unidade
Um profissional ativo SHALL criar paciente com origem `equipe`, sem senha, na unidade dele, com ele como profissional responsável inicial. O sistema MUST NOT criar usuário se o profissional não marcar convite.

#### Scenario: Cadastro sem convite
- **WHEN** o profissional salva um paciente novo sem marcar convite
- **THEN** a ficha existe na unidade dele e o app dessa pessoa ainda não tem conta

### Requirement: Busca não atravessa unidade
A busca por nome ou CPF SHALL ficar restrita à unidade do profissional. CPF de outra unidade MUST responder “já cadastrado” e MUST NOT devolver a ficha. CPF da própria unidade SHALL abrir a ficha existente, sem duplicar.

#### Scenario: CPF de outra unidade
- **WHEN** o profissional busca um CPF que já existe em outra unidade
- **THEN** o sistema responde “já cadastrado” e não mostra a outra ficha

### Requirement: Convite só liga com e-mail e CPF da ficha
O convite SHALL criar usuário `cidadao` em `convite_pendente`. A conta só MUST ficar ligada à ficha se o e-mail do convite for o da ficha e o CPF informado ao definir a senha for o CPF da ficha.

#### Scenario: CPF divergente no convite
- **WHEN** a pessoa define a senha informando um CPF diferente do da ficha
- **THEN** o sistema não liga a conta a essa ficha
