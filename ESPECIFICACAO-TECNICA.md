# Especificação técnica

Toda Saúde Municipal IA. Como as três aplicações são construídas.

O que cada tela faz está em [ESPECIFICACOES-DAS-APLICACOES.md](ESPECIFICACOES-DAS-APLICACOES.md). A primeira fatia, os cadastros, está em [ESPECIFICACAO-CADASTROS.md](ESPECIFICACAO-CADASTROS.md). As regras RN-01 a RN-06 e os contratos de dados do protótipo estão no [documento de projeto](DOCUMENTO-DE-PROJETO.md). Este arquivo fixa a stack e o corte entre clientes e API.

Decisão de 3 de dezembro de 2026: as três aplicações nascem em **Next.js**. O app do paciente é web, desenhado para o celular e instalável na tela inicial. Se o uso no telefone não ficar bom, troca-se só esse cliente. A API permanece.

```mermaid
flowchart LR
  Pac[apps/paciente] --> API[services/api]
  Atend[apps/atendimento] --> API
  Gest[apps/gestao] --> API
  API --> PG[(PostgreSQL)]
  API --> RD[(Redis)]
  API --> MI[(MinIO)]
  API --> KC[Keycloak]
```

---

## 1. Stack

| Peça | Escolha | Função |
| --- | --- | --- |
| App do paciente | Next.js, TypeScript, App Router | Uso no celular. Instalável. Um login, uma pessoa. |
| Atendimento | Next.js, TypeScript, App Router | Estação da UBS, tela larga. |
| Gestão | Next.js, TypeScript, App Router, MapLibre | Painel, mapa e campanha. Sem prontuário. |
| API | NestJS, TypeScript | Único escritor do prontuário, da campanha e do agregado. |
| Banco | PostgreSQL 16 com PostGIS | Cidadão, cuidado, território. |
| Fila e sessão quente | Redis | Vaga de campanha, presença na fila, pub/sub do tempo real. |
| Arquivo | MinIO | Foto, plano de parto, anexo. |
| Identidade | Keycloak | Login e papel. A API confere o papel em toda rota. |
| Tempo real | WebSocket no NestJS | Conduta, classificação e campanha chegam sem espera noturna. |
| Validação compartilhada | Zod, no pacote de contratos | O mesmo esquema vale no cliente e na API. |
| Borda de interoperabilidade | Módulo FHIR R4, atrás da API | e-SUS APS, SI-PNI e RNDS. O banco interno não é um servidor FHIR. |

Atendimento e gestão são dois aplicativos. Compartilham componentes, tipos e o cliente HTTP. O deploy e o papel de quem entra não se misturam.

Node.js na versão LTS corrente. Gerenciador do monorepo: pnpm.

---

## 2. Monorepo

```
apps/paciente        Next.js, viewport de celular
apps/atendimento     Next.js, estação
apps/gestao          Next.js, mapa e indicadores
services/api         NestJS
packages/contracts   tipos e esquemas Zod
packages/ui          componentes visuais comuns
packages/api-client  cliente HTTP e WebSocket tipado
```

`packages/ui` guarda botão, cartão, lista, modal, calendário e gráfico pequeno. O app do paciente aplica layout estreito. Atendimento e gestão aplicam layout de mesa. A cor segue o protótipo: azul-marinho `#0f172a`, teal `#0f766e`, âmbar só para prevenção e alerta.

O protótipo em `prototipo/index.html` continua como referência de fluxo. Não é o código do produto.

---

## 3. API

Uma base. Três clientes. Nenhum cliente grava direto no banco.

Módulos:

| Módulo | Guarda | Quem chama |
| --- | --- | --- |
| identidade | sessão Keycloak, papel, equipe, microárea | os três |
| cidadaos | pessoa, contato, endereço, foto, tipo sanguíneo, profissional que atende | paciente lê o seu; atendimento lê a fila |
| vinculos | responsável ou cuidador autorizado | paciente, atendimento |
| controle | pressão como condição, alergia, crônicas, histórico familiar | paciente edita só o histórico; atendimento edita o resto |
| afericoes | pressão, peso, IMC, glicemia, medidas da criança, movimentos do bebê | paciente registra o que é de casa; atendimento registra o que é da consulta |
| consultas | pedido, calendário, status | paciente pede; atendimento confirma |
| prescricoes | lista assinada, uso do dia quando a linha de cuidado pede | atendimento assina; paciente lê e, no crônico ou idoso, marca o uso do dia |
| vacinas | aplicadas e próximas | atendimento e calendário municipal; paciente lê |
| eventos | compromisso da pessoa e campanha do município, em coleções separadas | paciente cria o seu; gestão publica a campanha |
| notas | linha do tempo e pedido de acolhimento | atendimento escreve a evolução; paciente abre o acolhimento |
| classificacao | sadio ou monitorado, nome da linha, texto explicativo | atendimento e varredura |
| agregados | taxas por distrito, unidade e microárea, sem identificador | gestão |
| arquivos | foto e documento no MinIO | paciente e atendimento |
| auditoria | autor, data, ação, critério quando houver recomendação automática | os três, por trás |
| fhir | tradução de entrada e saída | integração, não as telas |

Toda rota carrega o papel. A API recusa o que o papel não assina. Prescrição medicamentosa só para o papel de medicina. Exame e vacina previstos em protocolo de enfermagem, para enfermagem. Evolução, para os três papéis da equipe. Notificação de violência e de agravo, para a equipe, nunca para a gestão em forma identificada.

O WebSocket publica, por CNS, o que mudou: prescrição, recomendação, classificação, consulta, campanha daquela pessoa. A gestão assina só o canal do território agregado.

PostgreSQL é a fonte. Redis não é prontuário. Se o Redis cair, a tela busca de novo na API. A vaga da campanha decrementa numa operação atômica no banco, com o Redis só para a leitura quente.

Foto e anexo guardam a chave do objeto. O binário fica no MinIO. A URL entregue ao cliente expira.

---

## 4. App do paciente

Next.js, mobile first. Largura de referência: 390 px. No computador, o miolo permanece numa coluna estreita, para o fluxo ser o mesmo do telefone.

Instalação: manifesto web e service worker. Na tela inicial o ícone abre o app sem a barra do navegador. O cache guarda o último cartão, o calendário e a lista de vacinas para leitura sem rede. Histórico familiar e medida digitada em casa entram numa fila local e sobem quando a rede volta. Conduta clínica não é criada offline.

Rotas:

| Rota | Tela |
| --- | --- |
| `/` | Início: profissional que atende, cartão, aferições, atividades, qualidade de vida, dados de controle |
| `/cadastro` | Foto, contato, endereço, controle em leitura, histórico familiar |
| `/consultas` | Calendário, lista, pedido de consulta |
| `/prescricoes` | Lista. Uso do dia só na linha crônica ou da pessoa idosa |
| `/vacinas` | Calendário da próxima e lista |
| `/eventos` | Meus eventos e campanhas do município |
| `/acolhimento` | Pedido discreto, fora da lista comum de consultas |

O login abre a pessoa autenticada. Dependente só aparece se existir vínculo. Trocar de pessoa no atendimento não muda esta sessão.

CNS e unidade não entram no cartão. Tipo sanguíneo entra. A foto abre o cadastro.

Gráficos de pressão e IMC são do pacote de UI, série curta, toque abre o modal com data. O mesmo componente serve peso e perímetro quando o ciclo for de criança, no vínculo do responsável.

Se o uso no celular falhar, o critério para trocar o cliente é objetivo: a pessoa não consegue pedir consulta, ver a vacina ou ler o cartão com uma mão, em rede móvel comum, numa tela de cerca de 390 px. A troca prevista é Expo (React Native), consumindo `packages/contracts` e `packages/api-client`. Telas e API não se redesenham.

---

## 5. Atendimento

Next.js para tela larga. Abaixo de 980 px as colunas empilham, para busca ativa em notebook pequeno. Não é o app do paciente.

Rotas:

| Rota | Tela |
| --- | --- |
| `/fila` | Busca por nome, CNS ou bairro. Etiqueta promoção ou prevenção |
| `/prontuario/[id]` | Cabeçalho com CNS e unidade, copiloto do papel, roteiro do ciclo, dados de controle, conduta, linha do tempo |
| `/prontuario/[id]/cartao` | Pré-visualização do que o app mostra, sem virar o login da pessoa |

Papéis no Keycloak: `medicina`, `enfermagem`, `servico_social`. Os três leem o prontuário da própria equipe ou microárea. O copiloto muda com o papel. Cada alerta traz o critério que o gerou.

A conduta é um formulário com quatro tipos: evolução, prescrição, exame ou vacina, reclassificação. A prescrição some para quem não é medicina, na tela e na API. Salvar publica no WebSocket daquela pessoa.

O histórico familiar chega do app em leitura. Condição de pressão, alergia e doenças crônicas são formulário da equipe.

O roteiro do ciclo é checklist da especificação funcional: criança, adolescente, adulto, saúde da mulher, pessoa idosa, e o fluxo de acidente com material biológico quando a pessoa atendida é trabalhadora da unidade. O checklist lembra. Não bloqueia a evolução livre.

---

## 6. Gestão

Next.js. Nenhuma rota recebe identificador de cidadão. A API de agregados recusa filtro que isole uma pessoa.

Rotas:

| Rota | Tela |
| --- | --- |
| `/` | Indicadores: vacina, promoção, prevenção, qualidade de vida, alertas, e as taxas de atraso da especificação funcional |
| `/mapa` | MapLibre sobre a malha. Camadas promoção, epidemiológica e sanitária |
| `/campanhas` | Publicar, encerrar, prorrogar, ajustar vaga. Público por ciclo, linha e território |
| `/biosseguranca` | Acidente agregado, vacina da equipe agregada, plano de resíduos da unidade |

O mapa consome GeoJSON por distrito, microárea e unidade, gerado a partir do PostGIS. Clique no polígono abre taxas e a recomendação de alocação. Sem nome.

Campanha publicada entra no WebSocket de quem está no público. A vaga cai na inscrição e volta no cancelamento.

Há dois recortes de idade, rotulados à parte. O painel de cobertura usa 0–11, 12–17, 18–59 e 60+. A geração de eventos do app usa 0–5, 6–19, 20–59 incluindo gestação, e 60+.

---

## 7. Identidade, LGPD e auditoria

Keycloak emite o token. A API valida assinatura, papel e escopo territorial.

| Papel | Entra em | Vê |
| --- | --- | --- |
| `cidadao` | app do paciente | o próprio CNS e os vínculos |
| `medicina`, `enfermagem`, `servico_social` | atendimento | a fila da equipe ou microárea |
| `gestao`, `vigilancia` | gestão | agregado |
| `gestao_unidade` | gestão, bloco de biossegurança | agregado da unidade, sem nome de acidente |

Consentimento no primeiro acesso do cidadão. Vínculo de cuidador é registro explícito, feito na equipe. Conteúdo sigiloso do adolescente não sai na conta do responsável: a API filtra por tipo de registro, não só por tela.

Auditoria imutável para evolução, prescrição, reclassificação, notificação e publicação de campanha. Recomendação automática guarda o critério junto do alerta.

Gestão não tem caminho de volta ao prontuário. Agregação é irreversível nesse aplicativo: a consulta já nasce sem identificador.

---

## 8. O que a primeira versão entrega

1. Cadastros desta primeira fatia: usuário, paciente pelas duas portas, profissional com CBO e administrador. O contrato está em [ESPECIFICACAO-CADASTROS.md](ESPECIFICACAO-CADASTROS.md).
2. Cartão, cadastro, aferição com gráfico, consulta pedida, lista de prescrição, vacina e os dois blocos de evento.
3. Fila, conduta com competência, linha do tempo e sincronização na hora com o celular.
4. Painel, mapa sem nome e campanha que aparece no app com vaga.

Ficam para a etapa seguinte, já com módulo previsto: varredura noturna da classificação, adaptador FHIR, fila offline completa e o cliente nativo, se o Next.js no celular não passar no critério da seção 4.

---

## 9. Fora desta especificação

Não escolhe provedor de nuvem, não estima prazo e não substitui os protocolos da Secretaria Municipal da Saúde nem o calendário do Programa Municipal de Imunização. Não autoriza o cliente a prescrever, ler exame ou conduzir violência. O manual de biossegurança permanece rotina da unidade; no produto entra o fluxo do trabalhador acidentado, no atendimento, e a contagem sem nome, na gestão.
