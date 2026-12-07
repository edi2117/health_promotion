# Tasks

## 1. Autocadastro

- [ ] 1.1 Criar a rota `/cadastrar` e a chamada que grava paciente `autocadastro` mais usuário `cidadao` ativo. Verificar com CPF novo: a pessoa entra no próprio cadastro.
- [ ] 1.2 Recusar CPF repetido. Verificar o cenário de ficha da equipe sem conta e o cenário de conta já ativa, sem corpo clínico na resposta.
- [ ] 1.3 Garantir que a sessão lista só a pessoa autenticada. Verificar que a resposta da home não traz outro paciente.

## 2. Cartão

- [ ] 2.1 Montar o cartão sem CNS e sem unidade, com tipo sanguíneo. Verificar o payload do cartão.
- [ ] 2.2 Permitir editar histórico familiar e manter condição clínica somente leitura. Verificar que salvar o histórico não muda a classificação.

## 3. Pedidos da pessoa

- [ ] 3.1 Listar consultas, mostrar o calendário e criar pedido com status Pendente. Verificar que a pessoa não confirma a consulta.
- [ ] 3.2 Listar prescrições sem ação de dose ou renovação. Verificar que a aba não envia marcação.
- [ ] 3.3 Listar vacinas aplicadas e marcar as próximas no calendário, sem lançar aplicação. Verificar uma data prevista visível.
- [ ] 3.4 Criar evento pessoal em coleção separada da campanha. Verificar que a vaga da campanha não muda.
