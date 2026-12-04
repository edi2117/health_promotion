# Toda Saúde Municipal IA

Documento de projeto — três aplicações sobre uma base única de cuidado, vigilância e campanhas.

Fontes lidas em 1º de dezembro de 2026:

- Protótipo interativo *Toda Saúde Municipal IA — Protótipo 3 Visões Integradas*: [sites.google.com/view/todasademunicipaliaprottipo3vi](https://sites.google.com/view/todasademunicipaliaprottipo3vi/full-page-embed)
- *Documento de Especificação Funcional (DEF) — Toda Saúde Municipal IA*, 5 páginas, escopo Aplicativo Cidadão, Estação Profissional e Gestão Municipal

O protótipo é uma única página web com estado compartilhado em memória e dados simulados. Este documento separa esse comportamento em três produtos de software que conversam pela mesma base e pelo mesmo motor de estratificação.

---

## 1. O que o produto é

O Toda Saúde Municipal IA operacionaliza, no município, a Política Nacional de Promoção da Saúde e a vigilância territorial. Liga o autocuidado da família ao trabalho das equipes da Atenção Primária e aos painéis de vigilância epidemiológica, sanitária e ambiental.

A unidade do sistema é o cidadão identificado pelo Cartão Nacional de Saúde (CNS), vinculado a uma unidade e a um distrito sanitário. A classificação desse cidadão muda. Quem está na trilha de promoção pode passar para prevenção e controle quando surge doença crônica, e o caminho inverso também existe quando a equipe reclassifica o programa. Essa mudança reescreve o cartão do paciente, os alertas do profissional e os totais do município.

Público: cidadãos de 0 a 100+ anos, responsáveis familiares, equipes de APS e multiprofissionais, gestores municipais e vigilância em saúde.

Identidade visual do protótipo: tipografia Inter, azul-marinho `#0f172a` no cabeçalho institucional, teal `#0d9488` como cor de ação, cartão verde para perfil sadio e cartão escuro para perfil monitorado. Selo de produto: “Ecossistema SUS • Tempo Real”. Subtítulo: “Cuidado Longitudinal, Estação Multiprofissional e Vigilância Territorial”.

---

## 2. Os três pilares

| Pilar | Produto | Quem usa | O que decide |
| --- | --- | --- | --- |
| 1 | App mobile do paciente | Cidadão e responsável familiar | Presença, dose do dia, agenda de vacina/exame, inscrição em campanha |
| 2 | Aplicação do profissional de saúde | Médico de família, enfermeiro APS, assistente social / equipe multi | Evolução, receita, exame, reclassificação de programa, busca ativa |
| 3 | Aplicação analítica e gerencial | Gestor municipal e vigilância | Onde alocar equipe, qual campanha publicar, qual distrito está em alerta |

Os três leem e escrevem o mesmo prontuário longitudinal, o mesmo cadastro de campanhas e os mesmos agregados territoriais. Nada que o profissional grava espera um lote noturno para aparecer no app do paciente. Campanha publicada pelo gestor entra na hora na aba de eventos do cidadão.

O que o protótipo mostra como “três telas de um site” vira, no projeto, três clientes:

1. Aplicativo móvel (e, se necessário, o mesmo fluxo em web responsiva) para o paciente.
2. Aplicação de estação de trabalho para a equipe da UBS, usada em consultório e em busca ativa.
3. Aplicação de gestão, com mapa, indicadores e operação de campanhas.

---

## 3. Regras que valem para os três pilares

O motor de estratificação é bidirecional. O cidadão não fica parado numa trilha. Registro feito por ele ou pela equipe reconfigura recomendações, alertas e painéis.

| Código | Regra | Efeito no produto |
| --- | --- | --- |
| RN-01 | Classificação dinâmica Sadio versus Monitorado | No cadastro e na varredura noturna, sexo, faixa etária e patologias definem a trilha. Sem patologia: Programa de Promoção da Saúde. Com crônico (hipertensão, diabetes e equivalentes): a trilha de promoção pura é bloqueada, sai alerta orientativo e o usuário migra para Prevenção e Controle Clínico. |
| RN-02 | Eventos por ciclo de vida | Vacinas, exames de rastreamento e consultas nascem das diretrizes do Ministério da Saúde em quatro faixas: 0–5, 6–19, 20–59 (inclui gestantes) e 60+. |
| RN-03 | Adesão individual | Percentual do cartão = 50% das recomendações preventivas/vacinais concluídas + 50% das doses do dia marcadas nas prescrições ativas. |
| RN-04 | Sincronização em tempo real | Prescrição, exame ou reclassificação na estação profissional atualizam na hora as abas do app do paciente. Renovação de receita e confirmação do paciente entram na linha do tempo da equipe. |
| RN-05 | Campanha imediata | Evento criado na gestão aparece na aba Eventos do app, com vagas que caem conforme a inscrição. |
| RN-06 | Agregação territorial anonimizada | Sintoma, adesão vacinal e risco ambiental sobem por distrito e microárea sem identificação pessoal. Alimentam o mapa e os alertas de surto. |

Fórmula de adesão, como o protótipo calcula:

```
adesão = arredondar(
  (recomendações concluídas / total de recomendações) × 0,5
  + (prescrições com dose de hoje marcada / total de prescrições) × 0,5
) × 100
```

Se não houver recomendações ou prescrições, o denominador daquela metade vale 1, para o cartão não quebrar.

Governança, comum aos três:

- LGPD (Lei 13.709/2018): consentimento explícito do cidadão, acesso por papel na estação profissional, anonimização irreversível nos painéis de gestão.
- Interoperabilidade preparada para HL7 FHIR com e-SUS APS, SI-PNI e sistemas de notificação epidemiológica (RNDS).
- Acessibilidade: linguagem clara, contraste para leitura assistida, vínculo de cuidador para criança e pessoa idosa.
- Auditoria: log imutável de prescrição, evolução e reclassificação, com os critérios que a IA usou em cada recomendação visíveis para quem recebe o alerta.

---

## 4. Pilar 1 — App mobile do paciente

### Para quem

Cidadão e responsável familiar. O mesmo login alterna o perfil de quem está sob seus cuidados: filho pequeno, o próprio adulto, pai ou mãe idoso. No protótipo isso aparece como seletor “Sincronizado com o Prontuário da Tela 2”, com quatro pessoas de demonstração. No produto, o seletor lista os dependentes autorizados, não um catálogo municipal.

### Tela de abertura

Cartão digital de saúde, colorido pela classificação da IA:

- Sadio: gradiente teal, selo “SADIO • PROMOÇÃO DA SAÚDE”, pílula “Perfil Sadio • Promoção Ativa”.
- Monitorado: gradiente azul-marinho, selo “MONITORADO • PREVENÇÃO CLÍNICA”, pílula “Migração IA • Prevenção & Controle”.

Ao lado do selo, uma frase curta explica por que a trilha está ativa. Exemplos reais do protótipo: puericultura sem comorbidade; ausência de patologia com rastreamento liberado; varredura noturna que encontrou hipertensão e diabetes e bloqueou a promoção pura; idosa com funcionalidade preservada em envelhecimento ativo.

Campos do cartão: nome, idade e fase do ciclo de vida, nome do programa, CNS, unidade/distrito de referência, tipo sanguíneo, adesão geral em percentual.

Bloco “Dados clínicos e bem-estar”, com a última aferição. Os sinais mudam com a idade e a condição. No protótipo:

- Lactente: peso/estatura, aleitamento, marcos do desenvolvimento, risco territorial.
- Adulto sadio: pressão, IMC, minutos de atividade na semana, qualidade de vida.
- Crônico: pressão, glicemia capilar, HbA1c, risco territorial.
- Pessoa idosa: pressão, equilíbrio/marcha (IVCF-20), convívio social, qualidade de vida.

Abaixo, “Determinantes e condições”: texto curto de contexto clínico e social, legível pelo próprio usuário.

### Quatro abas

**Consultas.** Lista presençais e teleatendimentos com título, unidade, profissional, data e hora. Status: Confirmada, Pendente, Reagendamento Solicitado. Ações: Confirmar presença e Reagendar. O status muda na hora e a equipe enxerga a confirmação na linha do tempo.

**Prescrições e receitas.** Medicamento ou plano terapêutico, posologia, validade. Ação principal: marcar ou desmarcar a dose de hoje. O cartão de adesão recalcula. Ação secundária: Renovar, que grava na linha do tempo multiprofissional um item “Solicitação App” com o texto da renovação, visível para a UBS.

**Recomendações e vacinas.** Carteira gerada pelo algoritmo de ciclo de vida e também por pedidos da equipe. Cada item tem categoria (Vacina ou Exame), título, prazo e status Pendente ou Concluída. Ações enquanto pendente: enviar para a agenda pessoal de saúde (com lembrete) e registrar realização. Item concluído fica marcado e entra no cálculo de adesão.

**Eventos e campanhas.** Ações municipais publicadas pela gestão: eixo temático, local, horário, vagas restantes. Inscrever confirma na hora e reduz uma vaga. Cancelar devolve a vaga. O mesmo registro alimenta a taxa de adesão que o gestor vê.

### O que o app não faz

Não emite receita, não reclassifica o próprio programa e não vê dado de outro cidadão fora do vínculo familiar autorizado. Não vê nome de vizinho no mapa. Campanha, vacina e consulta chegam prontas da base compartilhada.

### Casos que o protótipo já exercita

| Cidadão | Trilha | O que o app precisa sustentar |
| --- | --- | --- |
| Lucas Mendes Silva, 6 meses, CNS 704.8821.4410.0019, O+, UBS Parque das Flores | Promoção infantil e puericultura | Puericultura, vitamina D e ferro profilático, 3ª dose de Pentavalente e VIP pendentes, BCG e Hepatite B concluídas, vínculo da família |
| Mariana Costa Oliveira, 34 anos, CNS 700.4192.8831.0042, A+, UBS Vila Nova | Promoção, perfil sadio | Check-up, Papanicolau, perfil lipídico e glicemia, reforço dT concluído, plano de nutrição e hidratação, grupo de caminhada |
| Carlos Eduardo Pereira, 52 anos, CNS 708.1104.5592.0087, B+, UBS Jardim Esperança | Prevenção Hiperdia (HAS + DM2) | Losartana e metformina com validade, HbA1c e pé diabético pendentes, influenza concluída, consulta em horário estendido, alerta de dengue no território |
| Helena Rodrigues dos Santos, 71 anos, CNS 702.9930.1284.0063, AB+, UBS Centro Histórico | Envelhecimento ativo | Cálcio + vitamina D, pneumocócica pendente, densitometria pendente, influenza e COVID bivalente concluídas, vínculo “quero cuidar de…” com a filha |

Esses quatro registros são massa de demonstração. O produto nasce vazio e se preenche pelo cadastro, pelo e-SUS e pela equipe.

---

## 5. Pilar 2 — Aplicação do profissional de saúde

### Para quem

Três papéis no mesmo prontuário, com o copiloto e os destaques trocando de foco. O seletor fica no topo da estação:

| Papel | Foco do copiloto de IA |
| --- | --- |
| Médico(a) de família | Síntese clínica e terapêutica: desvio de parâmetro vital, meta de controle, exame de lesão de órgão-alvo, manutenção do perfil sadio |
| Enfermeiro(a) APS | Vigilância vacinal, rastreamento e cuidado: caderneta, pé diabético, queda, puericultura |
| Assistente social / multi | Determinantes sociais, equidade e território: CadÚnico, horário de trabalho, moradia, criadouro, grupo comunitário |

Um aviso fixo deixa explícito o contrato com o pilar 1: o que for salvo aqui aparece na hora no app do cidadão.

### Fila do dia e busca ativa

Lista pacientes agendados ou priorizados para busca ativa. Busca instantânea por nome, CNS ou bairro/distrito. Cada linha mostra avatar, nome, idade/fase e uma etiqueta Promoção (teal) ou Prevenção (âmbar). Selecionar a pessoa abre o prontuário à direita e, no protótipo, é a mesma pessoa que o portal do paciente está vendo. No produto, a fila é da equipe e da microárea, não um seletor global de demonstração.

Ação “Abrir no Portal do Paciente” existe no protótipo para a equipe conferir o que o cidadão vê. No produto isso vira uma pré-visualização do cartão daquele CNS, dentro da permissão do profissional, sem virar navegação livre entre aplicativos.

### Copiloto

Painel de apoio à decisão, não de diagnóstico autônomo. Lista dois ou três alertas já filtrados pelo papel e pelo paciente. Exemplos que o protótipo usa e que o produto precisa saber gerar:

- Medicina, lactente: percentil de crescimento e introdução alimentar com ferro e vitamina D.
- Enfermagem, lactente: 3ª dose de Pentavalente e VIP no mês, sinais de alerta respiratório.
- Serviço social, lactente: CadÚnico, UBS de referência, oficina de nutrição e horta comunitária.
- Medicina, adulto sadio: citopatológico em dia, manter atividade física.
- Medicina, crônico: PA limítrofe, HbA1c 7,1%, microalbuminúria, lesão de órgão-alvo.
- Enfermagem, crônico: adesão de 85% em 30 dias, pé diabético, influenza e hepatite B em dia, pneumocócica a checar.
- Serviço social, crônico: autônomo que não consegue horário comercial, microárea com alerta de dengue.
- Medicina, idosa: AMPI de baixo risco, rastreamento visual, auditivo e densitometria.
- Enfermagem, idosa: escala de queda e pneumocócica, hidratação no calor.
- Serviço social, idosa: mora só, filha próxima, oficina de convivência.

Cada alerta precisa guardar o critério usado, para a exigência de transparência algorítmica do DEF.

### Registrar conduta

Um formulário com quatro tipos. Todos exigem texto livre de orientação ao paciente e à equipe. O autor da nota é o papel logado (Medicina, Enfermagem ou Serviço Social).

| Tipo | Campos | O que grava no app do paciente |
| --- | --- | --- |
| Nota de evolução multiprofissional | Título do atendimento | Só a linha do tempo. Não cria receita nem vacina. |
| Nova prescrição / receita | Medicamento ou plano; posologia e horário | Nova linha em Prescrições, validade “90 dias (receita digital)” no protótipo, dose de hoje desmarcada, adesão recalculada |
| Solicitar exame / recomendação | Tipo Exame ou Vacina; nome | Nova linha pendente em Recomendações, ainda fora da agenda |
| Alterar programa | Sadio (promoção) ou Monitorado (prevenção); nome da linha de cuidado | Troca a cor do cartão, o selo, o nome do programa e o texto da IA. Recalcula os totais populacionais da gestão |

### Linha do tempo compartilhada

Ordem cronológica inversa. Cada registro tem papel, autor, data e texto. Papéis visuais: Medicina, Enfermagem, Serviço Social e Solicitação App (quando o paciente pede renovação). A continuidade do cuidado é essa lista única, não um prontuário por categoria profissional.

### Permissões

RBAC por papel. Os três leem o prontuário do paciente da própria equipe ou microárea. A diferença está no que o copiloto destaca e no que cada um tem autoridade clínica para assinar. O protótipo deixa os quatro tipos de conduta abertos para qualquer papel; o produto precisa amarrar prescrição medicamentosa ao profissional com competência legal para prescrever, e manter evolução, encaminhamento social e solicitação de rastreamento conforme o conselho e o protocolo municipal.

---

## 6. Pilar 3 — Aplicação analítica e gerencial de campanhas

Esta aplicação é a Visão 3 do DEF: monitoramento municipal e mapa territorial, com o gestor de campanhas como módulo operacional, não como relatório acessório. Quem publica campanha manda o convite para o app do paciente. Quem olha o mapa decide onde a campanha deve acontecer.

Tudo que é individual chega aqui agregado e sem nome, por distrito e microárea (RN-06).

### Painel de macroindicadores

Cinco cartões em tempo real, com os valores de demonstração do protótipo (município fictício de 148.800 habitantes, soma dos cinco distritos):

| Indicador | Valor de demonstração | Leitura |
| --- | --- | --- |
| Cobertura vacinal geral | 88,4% (+3,1 ponto no mês) | Meta PNI municipal: 90% |
| População em promoção (perfil sadio) | 96.420 (64,8%) | Trilhas preventivas ativas |
| População em prevenção / crônicos | 52.380 (35,2%) | Monitorados pela APS e pela IA |
| Índice de qualidade de vida | 7,9 / 10 | Nutrição, atividade e lazer. Faixa exibida: Bom |
| Alertas sanitários ativos | 4, dos quais 2 prioritários | Arboviroses, água e saneamento |

Os dois primeiros blocos populacionais têm de fechar com a reclassificação feita na estação profissional: cada cidadão que sai de sadio e entra em monitorado move uma unidade de um cartão para o outro.

### Mapa territorial

Mapa vetorial por distrito sanitário, com três camadas alternáveis. Clicar no distrito abre o diagnóstico. No protótipo o mapa é um SVG de cinco polígonos e um eixo hídrico decorativo. No produto o mapa usa a malha real do município, a microárea da ACS e a UBS de referência.

Camadas e legendas:

1. Densidade e promoção. Alta adesão (>70%), média (60–70%), expansão / busca ativa.
2. Vigilância epidemiológica. Controlado, vigilância sazonal, alerta (focos de dengue, síndromes gripais, surtos).
3. Vigilância sanitária e ambiente. Alta conformidade, monitoramento ambiental, inspeção prioritária (água, saneamento, estabelecimentos, criadouros).

Distritos de demonstração e o que o painel lateral mostra ao selecionar um deles: população, cobertura vacinal, perfil promoção versus prevenção, pirâmide etária local, situação epidemiológica, conformidade sanitária e uma recomendação prescritiva da IA para alocação de equipe.

| Distrito | População | Vacina | O que a IA pede no protótipo |
| --- | --- | --- | --- |
| Norte — Parque das Flores | 31.450 | 84,2% | Busca ativa infantil com ACS para chegar a 90% e mutirão de limpeza. 71% em promoção. Risco epidemiológico baixo. Saneamento 91%, 2 pontos de atenção. |
| Leste — Jardim Esperança | 38.900 | 85,6% | Prioridade de agentes de endemias e checklist sanitário no app do cidadão. 42% em prevenção. Alerta de Aedes +18%. Conformidade de depósitos 82%. |
| Centro — Centro Histórico | 24.800 | 92,1% | Manter polo de envelhecimento ativo e fiscalização de rotina de alimentos. 27% com 60 anos ou mais. 48 estabelecimentos fiscalizados, 94% regulares. |
| Oeste — Vila Nova | 29.150 | 90,4% | Referência municipal. Replicar a metodologia dos grupos de caminhada. 74% em promoção. Água 99,2%. |
| Sul — Vale Verde | 24.500 | 87,8% | UBS com vigilância ambiental na qualidade da água depois da chuva. 63% em promoção. Monitoramento hídrico e rede coletora em 2 microáreas. |

### Análise comparativa

Gráfico mensal, junho a novembro no protótipo, duas séries: ações de promoção/preventivo e atendimentos de urgência/agudos. A série de demonstração sobe de 62% para 83% no preventivo e cai de 38% para 17% na urgência. A pergunta que o gráfico responde é se a promoção está deslocando atendimento agudo.

Barras de cobertura vacinal por ciclo de vida, com peso populacional:

| Faixa | População | Cobertura no protótipo |
| --- | --- | --- |
| 0–11 anos | 18% | 91% |
| 12–17 anos | 11% | 83% |
| 18–59 anos | 53% | 86% |
| 60+ anos | 18% | 94% |

Há um ajuste de faixa em relação ao RN-02 do DEF (0–5, 6–19, 20–59, 60+). O produto deve expor as duas visões sem misturá-las: a regra de geração de eventos usa as faixas do Ministério da Saúde do DEF; o painel gerencial pode manter o recorte 0–11, 12–17, 18–59 e 60+ que o protótipo já comunica ao gestor, desde que o rótulo deixe a faixa explícita.

### Gestor de campanhas

Lista as campanhas vigentes com eixo, local, taxa de adesão e vagas. Publicar uma campanha pede título, local e eixo temático. No protótipo a data nasce como “Esta semana • Inscrições abertas” e as vagas nascem em 80. No produto a publicação pede também data, horário, vagas iniciais, distrito ou UBS de abrangência e público (ciclo de vida, perfil sadio, crônico, microárea).

Campanhas já desenhadas no protótipo:

| Campanha | Eixo | Local e horário | Vagas | Adesão | Quem já está inscrito na demo |
| --- | --- | --- | --- | --- | --- |
| Mutirão municipal de vacinação e atualização de caderneta | Imunização | Todas as UBS e Praça Central, sábado 8h–16h | 142 | 92% | Lucas, Helena |
| Caminhada orientada e alongamento nos parques | Atividade física | Parque Municipal e Praça Vila Nova, terças e quintas 7h30 | 38 | 84% | Mariana, Helena |
| Oficina de alimentação saudável e aproveitamento integral | Nutrição e bem-estar | Centro comunitário Jardim Esperança, quarta 14h | 24 | 79% | Carlos |
| Roda de saúde mental, sono e qualidade de vida | Saúde mental | Auditório UBS Centro Histórico, sexta 18h | 30 | 76% | ninguém |

Eixos oferecidos no formulário de publicação: Imunização, Atividade física, Nutrição e bem-estar, Vigilância sanitária. A roda de saúde mental existe na base, então Saúde mental entra como eixo de primeira classe no produto, junto dos quatro do formulário.

O que o gestor acompanha depois de publicar:

- inscritos e vagas restantes, batendo com o botão Participar do app;
- adesão realizada (quem foi, não só quem se inscreveu);
- recorte por distrito, UBS, faixa etária e perfil sadio versus monitorado, sempre agregado;
- ligação com o mapa: uma campanha de imunização no Norte responde ao 84,2% de cobertura; uma de vigilância no Leste responde ao alerta de Aedes.

Cancelar, encerrar, prorrogar e editar vaga não estão no protótipo. Entram no produto porque uma campanha publicada no app do cidadão não pode ficar sem dono operacional.

---

## 7. Como os três pilares se sincronizam

| Evento | Origem | Processamento | O que os outros pilares mostram |
| --- | --- | --- | --- |
| Receita ou pedido de exame | Profissional | Valida posologia e vínculo ao CNS | Aba Prescrições ou Recomendações do paciente; adesão recalculada |
| Reclassificação Sadio ↔ Monitorado | Profissional ou varredura noturna | Troca trilha, alertas e texto explicativo | Cor e programa do cartão; totais de promoção e prevenção na gestão |
| Renovação de receita ou confirmação de consulta | Paciente | Entra na linha do tempo assistencial | Ciência da equipe na estação profissional |
| Dose marcada ou vacina/exame concluído | Paciente | Recalcula adesão individual (RN-03) | Adesão na fila e, agregado, cobertura e IQV na gestão |
| Nova campanha | Gestão | Indexa por eixo, local, vaga e abrangência | Aba Eventos do paciente, com inscrição imediata |
| Inscrição ou cancelamento | Paciente | Decremento ou incremento de vaga | Vagas e adesão no gestor de campanhas |
| Sintoma, atraso vacinal, risco ambiental | Paciente, equipe ou vigilância | Agrega por distrito sem identificador | Cor da camada do mapa e recomendação de alocação |

Estado do protótipo: um objeto `patientsStore` (quatro cidadãos), uma lista `municipalCampaigns` e um objeto `districtsData`. Tudo vive na sessão do navegador. O rodapé avisa: “Estado sincronizado em sessão • Dados simulados para validação arquitetural”. O produto troca isso por uma base única com os mesmos contratos: cidadão, prescrição, recomendação, consulta, nota, campanha, inscrição, agregado territorial.

---

## 8. Contratos de dados que os três pilares compartilham

Extraídos do estado do protótipo, já com o nome do campo que a interface usa.

**Cidadão.** id, nome, rótulo curto, texto de idade e fase, CNS, distrito/UBS, tipo sanguíneo, status (`sadio` ou `monitorado`), nome do programa, texto da explicação da IA, sinais vitais (rótulo e valor), condições e determinantes, alertas do copiloto por papel, consultas, prescrições, recomendações, notas compartilhadas. No produto entram ainda sexo, data de nascimento, microárea, equipe, responsável familiar e consentimento.

**Consulta.** id, título, unidade e profissional, data e hora, status (`Confirmada`, `Pendente`, `Reagendamento Solicitado`).

**Prescrição.** id, nome, posologia, validade, dose de hoje marcada ou não.

**Recomendação.** id, categoria (`Vacina` ou `Exame`), título, prazo ou justificativa, status (`Pendente` ou `Concluída`), se já foi para a agenda.

**Nota.** papel (`Medicina`, `Enfermagem`, `Serviço Social`, `Solicitação App`), autor, data, texto.

**Campanha.** id, título, categoria/eixo, local, data e horário, vagas, lista de inscritos por cidadão (só nos pilares 1 e 2; o pilar 3 vê contagem), taxa de adesão.

**Distrito.** nome, população, pirâmide, cobertura vacinal, perfil promoção/prevenção, status epidemiológico, status sanitário, recomendação de alocação, cor e selo por camada.

**Série gerencial.** mês com percentual preventivo e percentual de urgência; faixa etária com peso populacional e cobertura vacinal.

---

## 9. O que o protótipo valida e o que o produto ainda precisa

O protótipo já prova a navegação, a cópia de interface e o efeito cruzado entre as três visões: receita nasce no profissional e existe no paciente; campanha nasce na gestão e existe no paciente; reclassificação muda a cor do cartão; dose marcada muda a adesão; inscrição diminui vaga.

Ainda não está no protótipo e entra no escopo do projeto:

- Login, consentimento LGPD e vínculo real de dependente. O seletor atual troca qualquer um dos quatro cidadãos sem autenticação.
- Separação de competência de prescrição por conselho profissional.
- Agenda real do município, fila por equipe/UBS e encaixe de reagendamento, em vez de só mudar o rótulo de status.
- Receita com validade calculada, assinatura e caminho de interoperabilidade FHIR / RNDS / e-SUS APS / SI-PNI. O protótipo grava “90 dias (receita digital)”.
- Varredura noturna de fato. Hoje a classificação muda quando o profissional escolhe o programa, ou já vem pronta na massa de demonstração. O texto do Carlos descreve a varredura; o código não a executa.
- Mapa da malha municipal real, microárea e camada geográfica, no lugar do SVG ilustrativo.
- Data, vagas, abrangência, público e encerramento da campanha. O formulário atual pede título, local e eixo.
- Eixo Saúde mental no formulário, já presente numa campanha da base.
- Alinhar as faixas etárias do RN-02 (0–5, 6–19, 20–59 incluindo gestantes, 60+) com as barras do painel (0–11, 12–17, 18–59, 60+).
- Log de auditoria e exibição do critério da IA junto de cada alerta, exigidos pelo DEF e apenas narrados no copiloto.
- Notificação push da agenda de saúde. O botão “enviar para minha agenda” só liga um flag local.

---

## 10. Critérios de aceite por pilar

**Paciente.** Um responsável abre o próprio cartão e o de um dependente. Confirma uma consulta, marca uma dose, pede renovação, manda uma vacina pendente para a agenda, registra a realização e se inscreve numa campanha com vaga. A adesão do cartão muda na hora. A renovação aparece para a equipe. A vaga da campanha cai para o gestor.

**Profissional.** Médico, enfermeiro e assistente social abrem o mesmo paciente e veem alertas diferentes. A busca acha por nome, CNS e bairro. Uma receita nova surge na aba de prescrições do app. Um exame novo surge em recomendações. Uma reclassificação troca o selo do cartão e move o cidadão entre os totais de promoção e prevenção. A nota de evolução não cria receita.

**Gestão e campanhas.** Os cinco indicadores abrem com a população fechando entre promoção e prevenção. As três camadas do mapa mudam cor e selo. O distrito selecionado mostra vacina, pirâmide, situação epidemiológica, situação sanitária e recomendação de equipe, sem nome de cidadão. Publicar uma campanha a faz aparecer no app do paciente com o eixo, o local e as vagas corretos. Inscrição e cancelamento no app atualizam a lista do gestor.

---

## 11. Mapa das especificações

Quatro documentos fecham o produto. Este é o de projeto: o que o sistema é e as regras RN-01 a RN-06. Os outros três descem para a aplicação, a construção e o cadastro.

```mermaid
flowchart LR
  Projeto[Documento de projeto]
  Apps[Especificações das aplicações]
  Tec[Especificação técnica]
  Cad[Especificação de cadastros]
  Projeto --> Apps
  Projeto --> Tec
  Apps --> Cad
  Tec --> Cad
```

| Documento | O que fecha |
| --- | --- |
| Este arquivo | Pilares, regras RN-01 a RN-06, sincronização |
| ESPECIFICACOES-DAS-APLICACOES.md | O que cada tela faz |
| ESPECIFICACAO-TECNICA.md | Stack, API, rotas e papéis |
| ESPECIFICACAO-CADASTROS.md | Usuário, paciente, profissional com CBO e administrador |

### 11.1 As três aplicações

A pessoa escreve no próprio cuidado. A equipe escreve a conduta. A gestão lê agregado e publica campanha. O prontuário identificado não sobe para a gestão.

```mermaid
flowchart TB
  Pessoa[Pessoa] --> App[App do paciente]
  Equipe[Equipe da UBS] --> At[Atendimento]
  Gestor[Gestão e vigilância] --> Ges[Gestão]
  App --> Base[(Prontuário)]
  At --> Base
  Base --> Agg[Agregado sem nome]
  Agg --> Ges
```

### 11.2 A construção

Três clientes Next.js. Uma API NestJS. O banco é a fonte. O Redis não guarda prontuário.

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

### 11.3 Os cadastros

O paciente nasce por duas portas e cai numa ficha só. Profissional e administrador nascem na gestão. O CBO escolhido define o papel.

```mermaid
flowchart TD
  App[App do paciente] -->|autocadastro| Pac[Paciente]
  UBS[Atendimento] -->|cadastro da equipe| Pac
  Pac --> ContaC[Usuário cidadão]
  Adm[Gestão] -->|CBO da tabela| Pro[Profissional clínico]
  Pro --> ContaP[Usuário profissional]
  Adm --> Admin[Administrador]
  Admin --> ContaA[Usuário administrador]
```

---

## 12. Fora deste documento

Este arquivo descreve o produto a construir a partir do protótipo e do DEF. Não substitui protocolo clínico do Ministério da Saúde, não define stack, não estima prazo e não autoriza uso dos dados simulados (nomes, CNS e indicadores) como cadastro real. Os CNS, os distritos e os percentuais são cenário de validação de arquitetura.
