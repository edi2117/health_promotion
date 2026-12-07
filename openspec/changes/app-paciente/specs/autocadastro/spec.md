# Spec Delta

## Purpose

Permitir que a pessoa crie a própria ficha e a própria conta no app, sem ver outro paciente e sem abrir uma ficha que a equipe já tenha cadastrado.

## ADDED Requirements

### Requirement: Autocadastro cria ficha e conta
O sistema SHALL criar um paciente com origem `autocadastro`, sem unidade e sem profissional responsável, e um usuário `cidadao` ativo, quando o CPF informado ainda não existe. CPF, nome, nascimento, telefone, e-mail, senha e endereço são obrigatórios. A validação do CPF MUST ser o dígito verificador, sem consulta externa.

#### Scenario: CPF novo
- **WHEN** a pessoa envia o autocadastro com um CPF válido que não existe
- **THEN** o sistema cria a ficha e a conta e abre o cadastro dessa pessoa

### Requirement: CPF já cadastrado não abre a ficha
O sistema MUST NOT criar uma segunda ficha para o mesmo CPF. Se já existe usuário ativo, o sistema SHALL pedir o login existente. Se a ficha existe sem usuário, o sistema MUST NOT mostrar os dados clínicos e SHALL informar que o acesso chega por convite.

#### Scenario: Ficha da equipe sem conta
- **WHEN** a pessoa tenta se cadastrar com o CPF de um paciente criado pela equipe e ainda sem usuário
- **THEN** o sistema não abre a ficha e informa que o cadastro já existe e que o acesso chega por convite

#### Scenario: Conta já ativa
- **WHEN** a pessoa tenta se cadastrar com um CPF que já tem usuário ativo
- **THEN** o sistema pede para entrar com a conta existente e não mostra dado clínico

### Requirement: A conta mostra uma pessoa
O app do paciente SHALL mostrar somente a pessoa dona do CPF autenticado. O sistema MUST NOT listar outros pacientes nem oferecer criação de profissional ou administrador.

#### Scenario: Sessão autenticada
- **WHEN** a pessoa entra com a própria conta
- **THEN** o app mostra só a ficha dela
