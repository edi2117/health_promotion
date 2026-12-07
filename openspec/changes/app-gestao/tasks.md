# Tasks

## 1. Profissional clínico

- [ ] 1.1 Semear o catálogo com `cadastros/cbo-cabergs-tiss-2021.csv`. Verificar 83 códigos e recusa de código ausente.
- [ ] 1.2 Criar profissional só com papel `gestao`, derivando papel e conselho na API. Verificar CBO 225130 como `medicina` e CRM, e recusa vinda de `vigilancia`.
- [ ] 1.3 Deixar serviço social fora do formulário. Verificar a lista de opções.
- [ ] 1.4 Inativar bloqueando o login e conservando a ficha. Verificar que o usuário não entra e a ficha continua.

## 2. Administrador

- [ ] 2.1 Criar `gestao`, `vigilancia` e `gestao_unidade` sem CBO. Verificar que `vigilancia` não abre `/cadastros/profissionais`.
- [ ] 2.2 Impedir que o `gestao` inative a si mesmo e que o último `gestao` ativo seja inativado. Verificar a recusa.

## 3. Território e campanha

- [ ] 3.1 Servir painel e mapa sem identificador de cidadão e recusar rota de paciente. Verificar o clique num distrito e o erro da ficha.
- [ ] 3.2 Publicar campanha, decrementar a vaga na inscrição e devolvê-la no cancelamento, em operação atômica no PostgreSQL. Verificar a contagem antes e depois.
