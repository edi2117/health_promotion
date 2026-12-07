# Tasks

## 1. Cadastro pela equipe

- [ ] 1.1 Criar `/pacientes/novo` gravando origem `equipe`, unidade do profissional e sem usuário. Verificar ficha na unidade e ausência de conta.
- [ ] 1.2 Buscar por nome e CPF só na unidade. Verificar “já cadastrado” sem ficha para CPF de outra unidade, e edição sem duplicar para CPF da própria.
- [ ] 1.3 Enviar convite `convite_pendente` e ligar a conta só com e-mail e CPF da ficha. Verificar que CPF divergente não liga.

## 2. Fila

- [ ] 2.1 Listar a fila da equipe ou microárea. Verificar que trocar o paciente da fila não altera a pessoa autenticada no app.

## 3. Conduta

- [ ] 3.1 Recusar prescrição medicamentosa de quem não é `medicina`. Verificar com papel `enfermagem`.
- [ ] 3.2 Recusar a conduta do enfermeiro para CBO 322205 e 322230. Verificar a assinatura recusada.
- [ ] 3.3 Recusar criação de profissional a partir da estação. Verificar a resposta de erro.
