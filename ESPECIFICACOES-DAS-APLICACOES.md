# Especificações das três aplicações

Toda Saúde Municipal IA. Especificação funcional do app do paciente, da estação de atendimento e da aplicação de gestão.

Este arquivo detalha o que cada aplicação faz. A stack e o corte entre clientes e API estão na [especificação técnica](ESPECIFICACAO-TECNICA.md). Os cadastros que abrem o produto — usuário, paciente, profissional clínico e administrador — estão na [especificação de cadastros](ESPECIFICACAO-CADASTROS.md). O enquadramento do produto, as regras RN-01 a RN-06 e os contratos de dados continuam no [documento de projeto](DOCUMENTO-DE-PROJETO.md). Onde os dois divergem, vale este arquivo: ele incorpora o que foi decidido no protótipo do paciente e o que os protocolos da Secretaria Municipal da Saúde de São Paulo autorizam acrescentar.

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

Fontes clínicas lidas em 2 de dezembro de 2026, todas da atenção básica municipal:

- Módulo 1 — Atenção Primária à Saúde da Criança e do Adolescente
- Módulo 2 — Atenção Primária à Saúde da Pessoa Idosa
- Módulo 3 — Atenção Primária à Saúde da Pessoa Adulta
- Módulo 4 — Atenção Primária à Saúde da Mulher, 5ª edição, setembro de 2026
- Risco biológico e biossegurança na saúde, 2ª edição, atualização 2023

Esses protocolos orientam lembrete, pedido e roteiro de consulta. Não viram diagnóstico nem prescrição dentro do app. Conduta, dose e leitura de exame ficam com o profissional que tem competência para assinar.

Nomes, CNS e números usados no protótipo são cenário de demonstração. O produto nasce vazio.

---

## Como as três aplicações se dividem

| Aplicação | Quem entra | O que pode fazer | O que recebe dos outros |
| --- | --- | --- | --- |
| App do paciente | A pessoa autenticada e, se houver vínculo, quem ela cuida | Ver o próprio cuidado, registrar o que é dela, pedir consulta, vacina e evento, inscrever-se em campanha | Conduta, receita, exame, vacina, classificação e campanha |
| Atendimento | Médico de família, enfermagem da APS, serviço social e equipe multi, na própria equipe ou microárea | Atender, registrar, prescrever dentro da competência, classificar, notificar | Pedidos, registros e confirmações vindos do app |
| Gestão | Gestor municipal e vigilância | Ver cobertura e atraso, publicar campanha, acompanhar a unidade | Agregados sem nome de pessoa |

A pessoa autenticada no app do paciente não vê a fila do município. A fila existe só no atendimento. A gestão não vê prontuário.

---

# 1. App do paciente

## 1.1 Objetivo

Dar à pessoa o próprio cuidado longitudinal: quem a atende, o que foi medido, o que está para fazer e o que ela mesma pode registrar ou pedir. O app acompanha o ciclo de vida. A tela de início muda com a idade e com a linha de cuidado. A estrutura das abas permanece.

## 1.2 Quem usa

- A pessoa adulta, a adolescente com acesso próprio e a pessoa idosa, cada uma no próprio login.
- O responsável legal, para a criança e para a pessoa idosa que autorizou um cuidador. Esse vínculo é cadastrado pela equipe. A lista mostra só quem está vinculado àquela conta. Não existe seletor de pacientes da unidade.
- No protótipo, a sessão do paciente é uma pessoa só: Mariana Costa Oliveira, atendida pela Dra. Camila Torres. Lucas, Carlos e Helena existem na fila do atendimento, não no app do paciente.

## 1.3 O que a pessoa vê ao abrir

Cabeçalho com o rótulo “Profissional que atende” e o nome de quem acompanha aquela pessoa na unidade. Não usa o rótulo “responsável familiar”.

Cartão:

- foto, que abre o cadastro;
- selo da linha de cuidado (promoção ou prevenção);
- nome, idade, fase e nome do programa;
- tipo sanguíneo.

O cartão não mostra CNS nem unidade. Esses dados ficam no prontuário da equipe. O CNS pode constar do cadastro, em campo de leitura, se a pessoa precisar conferir.

Texto curto, em linguagem comum, explicando por que a linha de cuidado está ativa.

## 1.4 Cadastro

Aberto pela foto.

- Contato: telefone e e-mail.
- Endereço.
- Profissional responsável, em leitura.
- Dados de controle registrados pela equipe, em leitura: condição de pressão, alergia, doenças crônicas.
- Histórico familiar, editável pela pessoa. Exemplos que os protocolos usam: hipertensão, diabetes, pré-eclâmpsia, câncer de mama ou ovário em familiar de primeiro grau, gemelaridade.
- Para a criança, o responsável completa contato e endereço. O histórico familiar segue editável por quem cuida. Condição clínica da criança continua com a equipe.

Salvar o histórico familiar grava no prontuário e aparece na próxima abertura. Não reclassifica o programa. A reclassificação é da equipe.

## 1.5 Início

Bloco “Última aferição”, em cards. Cada card que tem série mostra um gráfico pequeno. O toque abre a lista com data.

| Ciclo | Cards | O que o toque abre |
| --- | --- | --- |
| Criança | Peso, estatura, perímetro cefálico até a idade prevista no Módulo 1 | Medidas com data |
| Adolescente e adulto | Pressão e IMC | Medições e pesagens com data |
| Gestante | Pressão, peso e, a partir da 34ª semana, movimentos do bebê em uma hora | Séries com data. Menos de quatro movimentos orienta a procurar a maternidade de referência |
| Pessoa com diabetes | Pressão, glicemia e IMC | Séries com data |
| Pessoa idosa | Pressão, equilíbrio ou queda recente, e glicemia se houver diabetes | Séries com data |

Atividades: nome da atividade, duração e data. Não basta o total da semana.

Qualidade de vida: nota única. O toque abre as pontuações que formaram a nota. Os componentes mudam com o ciclo: sono, alimentação, atividade, humor e convívio no adulto; fogacho, sono, humor, desconforto e urgência urinária no climatério; convívio e medo de cair na pessoa idosa.

Dados de controle, no mesmo desenho dos cards de aferição:

- Pressão, alergia e doenças crônicas, com a marca “Médica”. A pessoa lê. Quem grava é a equipe.
- Histórico familiar, com campo de texto e salvar.

## 1.6 Consultas

- Calendário do mês, com os dias que já têm consulta.
- Lista: título, local, profissional, data, hora e status (Confirmada, Pendente, Reagendamento solicitado).
- Formulário para pedir uma nova consulta: motivo, data e hora. O pedido entra como Pendente, “a confirmar com” o profissional que atende, e o dia fica marcado no calendário.

A confirmação da equipe devolve o status Confirmada. A pessoa não confirma a própria consulta no lugar da unidade.

Pedidos que o calendário precisa aceitar, conforme o ciclo:

- Criança: puericultura nos marcos de 1, 2, 4, 6, 9, 12, 18 e 24 meses e, depois dos 2 anos, consulta anual. Risco médio e alto seguem a grade do Módulo 1: 12 consultas no primeiro ano, 4 no segundo e semestrais a seguir.
- Adolescente: consulta de adolescência, com sigilo em relação ao responsável quando o tema for sexualidade ou saúde mental.
- Adulto: medida anual de pressão a partir dos 18 anos; risco cardiovascular anual dos 40 aos 74 anos; rastreamento de colesterol a partir dos 35 anos nos homens e dos 45 nas mulheres, ou antes quando a equipe marcar alto risco; hepatites B e C a partir dos 40 anos; diabetes quando houver fator de risco, com retorno em até 3 anos, ou anual se houver pré-diabetes.
- Gestação: início até a 12ª semana; mensal até a 28ª; quinzenal da 28ª à 36ª; semanal da 36ª à 39ª; consulta médica na 40ª. Também pré-concepção, pré-natal do parceiro ou da parceira e visita domiciliar.
- Puerpério: retorno o mais cedo possível dentro de seis semanas após o parto.
- Climatério: consulta entre 40 e 65 anos.
- Pessoa idosa: consulta da avaliação multidimensional.
- Qualquer ciclo: queixa que o protocolo trata como porta de entrada (febre, falta de ar, nódulo ou alteração na mama, corrimento, dor pélvica, queda, confusão, sintoma de dengue). O app abre o pedido. Não sugere diagnóstico.
- Anticoncepção de emergência e acidente com material biológico no trabalho: pedido com prioridade, sem dose e sem esquema no app.
- Acolhimento por violência: botão discreto, fora da agenda visível na lista comum, sem exigir boletim.

## 1.7 Prescrições

Lista o que a equipe já registrou: nome, posologia e validade. Não há botão de renovar nem de marcar dose nesta aba.

Quem vive com doença crônica ou é pessoa idosa ganha, nos dados de controle, um registro de uso do dia. Esse registro alimenta a adesão. Não edita a receita.

Pedido de troca de método contraceptivo ou relato de efeito indesejado vira uma consulta, não uma receita nova.

## 1.8 Vacinas

- Calendário das próximas doses, aberto no mês da próxima vacina.
- Lista do que já foi aplicado e do que está pendente, com status.

O que o calendário mostra, sempre calculado pela equipe e pelo calendário municipal, nunca escolhido pela pessoa:

- Criança e adolescente: caderneta do Programa Municipal de Imunização.
- Adulto: reforço de difteria e tétano a cada 10 anos, ou a cada 5 em ferimento grave; hepatite B se o esquema estiver incompleto; febre amarela conforme o calendário vigente.
- Gestante: dTpa a partir da 20ª semana, hepatite B se incompleta, influenza na sazonalidade, COVID-19 anual.
- Pessoa idosa: vacinas do calendário da idade, inclusive a situação de pneumocócica e influenza quando a equipe registrar pendência.
- Cuidado sexual: HPV e hepatite B quando idade e indicação couberem.

## 1.9 Eventos

Dois blocos separados.

- Meus eventos: botão “Cadastrar evento”, com nome, local e quando. São compromissos da pessoa, como dentista ou caminhada da vizinhança.
- Campanhas do município: título, eixo, local, horário e vagas. Participar inscreve na hora e reduz uma vaga. Cancelar devolve a vaga.

Campanhas que os protocolos sustentam como oferta: grupo de gestantes, aleitamento, cessação de tabaco, alimentação, atividade física, práticas integrativas, vacinação e dignidade menstrual para quem estiver na regra do programa.

## 1.10 O que muda por ciclo, sem trocar as abas

| Ciclo | Registro que a pessoa ou quem cuida faz | Lembrete que a equipe dispara |
| --- | --- | --- |
| Criança | Alimentação, sono, atividades e brincar, medidas quando a família aferir em casa | Puericultura, vacina, curva de crescimento, saúde bucal |
| Adolescente | Tempo de tela, atividade, peso | Vacina, consulta de adolescência |
| Adulto | Pressão em casa quando a equipe pedir monitorização residencial, atividade, alimentação, tabaco e álcool como pedido de grupo | Rastreamentos da seção 1.6 |
| Gestante | Pressão, peso, movimentos a partir da 34ª semana, plano de parto preenchido com a equipe | Grade de pré-natal, vacinas, cartão da gestante em leitura, com o hospital de referência |
| Climatério | Pontuações de qualidade de vida e queixas | Mamografia e citologia se a indicação existir |
| Pessoa idosa | Quedas, medicamentos em uso, alimentação, uso de prótese | Avaliação multidimensional, vacinas, densitometria se pendente |

Citologia, para quem tem útero: lembrete dos 25 aos 64 anos, no ritmo de dois exames anuais negativos e depois a cada três anos. Mamografia, no Módulo 4: anual dos 40 aos 75 anos; a partir dos 35 se houver familiar de primeiro grau com câncer de mama ou ovário. O autoexame não é rastreamento. Perceber uma mudança abre consulta.

A classificação de risco, o M-CHAT, a leitura de exame e o encaminhamento ao pré-natal de alto risco não aparecem como ação da pessoa.

## 1.11 Regras

- A sessão mostra uma pessoa. Dependente só entra por vínculo autorizado.
- Foto, contato, endereço e histórico familiar são da pessoa ou de quem cuida.
- Pressão como condição, alergia, doenças crônicas, receitas, vacinas e classificação são da equipe.
- Consulta pedida nasce Pendente.
- Evento próprio e campanha municipal não se misturam.
- Adesão do cartão, quando exibida fora do cartão clínico, usa a regra RN-03 do documento de projeto. A metade das doses conta o registro de uso do dia de quem tem doença crônica ou é pessoa idosa. Quem não tem prescrição ativa não é punido com zero: o denominador daquela metade vale 1.
- Adolescente: sexualidade, IST, gravidez e saúde mental ficam no acesso da própria adolescente. O responsável vê puericultura, vacina e consulta geral enquanto o vínculo de cuidado existir, e deixa de ver o conteúdo sigiloso.

## 1.12 Critério de aceite

Uma pessoa entra e vê só os próprios dados, o profissional que a atende, a foto, o tipo sanguíneo e nenhum CNS no cartão. Abre o cadastro, salva o histórico familiar e encontra pressão, alergia e crônicas em leitura. Abre pressão, IMC e qualidade de vida e vê data e valores. Vê atividade com nome e duração. Pede uma consulta e a encontra no calendário como Pendente. Vê prescrição só em lista. Vê vacina aplicada e a próxima no calendário. Cadastra um evento seu e ele não aparece no meio das campanhas. Inscreve-se numa campanha e a vaga cai. Uma criança só abre na conta do responsável vinculado. Uma adolescente vê o pedido de saúde sexual no próprio acesso.

---

# 2. Atendimento

## 2.1 Objetivo

Ser a estação da equipe na UBS e na busca ativa. O prontuário é um só. O roteiro da consulta muda com o ciclo de vida e com o papel de quem atende. O que for salvo aparece no app daquela pessoa.

## 2.2 Quem usa

- Médico ou médica de família.
- Enfermeiro ou enfermeira da APS.
- Serviço social e demais profissionais da equipe multi.

Os três leem o prontuário de quem está na equipe ou na microárea. Assinam só o que a competência do conselho e o protocolo municipal permitem. Prescrição medicamentosa fica com quem pode prescrever. Evolução, rastreamento previsto em protocolo de enfermagem e encaminhamento social seguem o papel.

## 2.3 Fila

Lista de quem está agendado ou em busca ativa naquele dia. Busca por nome, CNS ou bairro. Cada linha mostra nome, idade, fase e a etiqueta Promoção ou Prevenção.

Selecionar a pessoa abre o prontuário. Não altera o app do paciente, que permanece na pessoa autenticada lá.

A equipe pode abrir uma pré-visualização do cartão daquela pessoa, para conferir o que o app mostra. Essa pré-visualização não é um login no app.

## 2.4 Cabeçalho clínico

Nome, idade, fase, CNS, unidade, tipo sanguíneo, linha de cuidado e o texto que explica a classificação. A equipe vê o CNS e a unidade. O app do paciente não os coloca no cartão.

Dados de controle editáveis aqui, e só aqui: condição de pressão, alergia, doenças crônicas. O histórico familiar aparece em leitura, com a autoria de quem o digitou no app.

## 2.5 Copiloto

Dois ou três alertas, filtrados pelo papel e pela pessoa. Cada alerta guarda o critério que o gerou, visível para quem atende.

O foco por papel:

- Medicina: desvio de parâmetro, meta de controle, exame de lesão de órgão-alvo, manutenção de quem está em promoção.
- Enfermagem: caderneta, rastreamento, pé diabético, queda, puericultura, pré-natal.
- Serviço social e multi: moradia, trabalho, CadÚnico, rede, criadouro, grupo comunitário.

O copiloto não fecha diagnóstico nem grava conduta sozinho.

## 2.6 Roteiro por ciclo

O prontuário abre o roteiro do ciclo. A equipe marca o que fez e escreve a evolução. O roteiro lembra. Não impede o registro livre.

**Criança.** Primeira consulta do recém-nascido com a puérpera. Idade corrigida se prematuro, até o limite do Módulo 1. Checklist da idade: peso, estatura, perímetro, desenvolvimento, vacina, alimentação, sono seguro, saúde bucal. M-CHAT quando a idade e a linha de cuidado indicarem repetição. Classificação de risco habitual, médio ou alto, que redefine a periodicidade no app. Sífilis congênita e exposição a tuberculose, HIV e hepatites ficam em trilha própria, com busca de falta.

**Adolescente.** Consulta com registro do que é sigiloso. Puberdade, vacina, IST, gravidez, saúde mental, bullying, uso de telas. Violência contra criança e adolescente gera notificação pela equipe, não um aviso ao agressor.

**Adulto.** Pressão e classificação. Risco cardiovascular dos 40 aos 74 anos, anual. Rastreamento de diabetes, lipídios e hepatites B e C nos critérios do Módulo 3. Pé diabético em quem tem diabetes. Asma, DPOC, rinite, tireoide e saúde mental como queixa conduzida na consulta. Tuberculose com tratamento observado, efeito adverso e avaliação de contatos. Hanseníase. Arbovirose, com conduta própria se a pessoa estiver gestante. Queixa comum da APS vira evolução.

**Saúde da mulher.** Pré-concepção, pré-natal intercalado com a medicina, cartão da gestante com hospital de referência, plano de parto, vacinas da gestação, citologia, exame das mamas, climatério, puerpério e aleitamento. Encaminhamento ao pré-natal de alto risco é ato da equipe.

**Pessoa idosa.** Avaliação multidimensional. Quedas, memória, humor, delirium, incontinência, hipotensão ao levantar, osteoporose, saúde bucal e prótese, reconciliação de medicamentos, saúde sexual se a pessoa trouxer a queixa. Violência contra a pessoa idosa segue o fluxo de notificação do Módulo 2.

**Trabalhador da unidade e acidente biológico.** Quando a pessoa atendida é trabalhadora e o motivo é exposição a material biológico, a estação abre o fluxo do manual de biossegurança: registro do acidente, notificação, hepatites B e C, tuberculose ocupacional e situação vacinal de quem trabalha na saúde. Esse fluxo não aparece na consulta de outra pessoa.

## 2.7 Conduta

Quatro tipos. Todos pedem texto de orientação. O autor é o papel logado.

| Tipo | O que a equipe informa | O que o app da pessoa recebe |
| --- | --- | --- |
| Evolução | Título e texto | Linha do tempo. Não cria receita nem vacina |
| Prescrição | Nome, posologia, validade | Nova linha na lista de prescrições |
| Exame ou vacina | Categoria e nome | Item pendente em vacinas ou na lista de recomendações da equipe |
| Reclassificar | Promoção ou prevenção, e o nome da linha | Selo, cor e texto do cartão. Os totais da gestão se movem |

Dados de controle salvos aqui atualizam os cards de leitura no app.

## 2.8 Linha do tempo

Uma lista, da mais recente para a mais antiga, com papel, autor, data e texto. Entram Medicina, Enfermagem, Serviço Social e o pedido vindo do app (consulta, troca de método, acolhimento). A continuidade é essa lista, não um prontuário por profissão.

## 2.9 Regras

- A fila é da equipe. Não é a sessão do app do paciente.
- Competência de prescrição é do conselho e do protocolo, não do papel genérico “profissional”.
- Alerta do copiloto mostra o critério.
- Notificação de violência e de agravo de notificação compulsória é registro da equipe, com o destino que a lei e a SMS definem.
- Biossegurança de procedimento (mão, EPI, resíduo) é rotina da unidade, não campo do prontuário da pessoa atendida. O que entra no prontuário é o acidente de trabalho com material biológico.

## 2.10 Critério de aceite

Medicina, enfermagem e serviço social abrem a mesma pessoa e veem alertas diferentes. A busca acha por nome, CNS e bairro. Trocar a pessoa na fila não troca quem está logado no app do paciente. Uma prescrição nova aparece na lista do app. Um exame novo aparece como pendência. Reclassificar muda o selo do cartão e move a contagem da gestão. Evolução não cria receita. Salvar alergia ou doença crônica aparece no card de controle do app, em leitura. O histórico familiar digitado no app aparece na estação sem poder ser apagado por engano no lugar da pessoa: a equipe lê e, se precisar corrigir com a pessoa, registra nota. Consulta pedida no app entra na linha do tempo como pendência.

---

# 3. Gestão

## 3.1 Objetivo

Mostrar onde o município está descoberto, atrasado ou em alerta, e publicar a campanha que o app oferece. Tudo que é de uma pessoa chega agregado, sem nome, por distrito, unidade e microárea.

## 3.2 Quem usa

Gestor da atenção básica, vigilância epidemiológica e vigilância sanitária. Papel de leitura ampliada no território. Quem publica campanha precisa do papel operacional de campanha. Quem vê biossegurança da unidade precisa do papel de gestão da unidade ou de vigilância em saúde do trabalhador.

## 3.3 Painel

Indicadores em tempo real, fechando com a reclassificação feita no atendimento:

- cobertura vacinal geral, com a meta municipal visível;
- população em promoção e população em prevenção, somando o total do território;
- índice de qualidade de vida, construído dos registros de alimentação, atividade e convívio;
- alertas sanitários ativos, com os prioritários separados.

Recortes que os protocolos acrescentam, sempre em taxa ou contagem:

- puericultura em dia, separada por risco habitual, médio e alto;
- pré-natal com início até a 12ª semana e com o mínimo de sete consultas;
- citologia e mamografia fora do prazo;
- adultos com pressão medida no ano;
- risco cardiovascular registrado entre 40 e 74 anos;
- pessoas idosas com avaliação multidimensional e com queda registrada no período;
- tuberculose: tratamento interrompido e contatos avaliados;
- arbovirose por território.

## 3.4 Mapa

Malha do município, com distrito, microárea e unidade. Três camadas:

- promoção e busca ativa, pela adesão e pela cobertura;
- vigilância epidemiológica, com controlado, sazonal e alerta;
- vigilância sanitária e ambiente, com conformidade, monitoramento e inspeção.

Selecionar um território abre população, cobertura, pirâmide, situação epidemiológica, situação sanitária e uma recomendação de alocação. Sem nome de pessoa.

As faixas do painel de cobertura vacinal (0–11, 12–17, 18–59, 60+) permanecem rotuladas assim. A geração de eventos do app usa as faixas do documento de projeto (0–5, 6–19, 20–59 incluindo gestação, 60+). As duas não se misturam na mesma barra.

## 3.5 Campanhas

Publicar pede título, eixo, local, data, horário, vagas, abrangência (município, distrito ou unidade) e público (ciclo, linha de cuidado, microárea).

Eixos: Imunização, Atividade física, Nutrição e bem-estar, Saúde mental, Vigilância sanitária, Pré-natal e grupos da linha da mulher, Práticas integrativas.

Depois de publicar, a gestão vê inscritos, vagas restantes, quem compareceu em contagem, e o recorte agregado por território, faixa e linha de cuidado. Pode encerrar, prorrogar, cancelar e ajustar vaga. Campanha cancelada sai do app.

A inscrição feita no app reduz a vaga na hora. O cancelamento devolve.

## 3.6 Biossegurança da unidade

Bloco separado do mapa de pacientes. Por unidade:

- acidentes com material biológico no período;
- situação vacinal agregada de quem trabalha na unidade;
- plano de gerenciamento de resíduos: existente, vigente ou vencido.

Não lista o nome de quem se acidentou. O caso individual fica no atendimento do trabalhador.

## 3.7 Regras

- Nenhum indicador abre prontuário.
- Campanha publicada entra no app na hora, só para o público da abrangência.
- Alerta epidemiológico muda a camada do mapa e pode sugerir campanha. Não dispara mensagem com nome de morador.
- O total de promoção mais prevenção fecha com a população da base.

## 3.8 Critério de aceite

Os indicadores de promoção e prevenção somam a população. O mapa troca de camada e o território aberto não mostra nome. Publicar uma campanha a faz aparecer no app de quem está no público, com vaga correta. Inscrição e cancelamento no app atualizam a vaga. Puericultura, pré-natal, rastreamento e avaliação da pessoa idosa aparecem como taxa de atraso. O bloco de biossegurança mostra acidente, vacina da equipe e resíduo, sem identificar a pessoa.

---

## O que atravessa as três

| Acontece | Onde nasce | Onde aparece |
| --- | --- | --- |
| Pedido de consulta, evento próprio, histórico familiar, medida digitada em casa | App | Linha do tempo e calendário da equipe |
| Receita, exame, vacina, dado de controle clínico, reclassificação | Atendimento | App, em leitura, na hora |
| Campanha | Gestão | App, bloco de campanhas do município |
| Inscrição | App | Vaga na gestão |
| Atraso de vacina, puericultura, pré-natal, rastreamento, queda | Base, a partir do registro clínico | Taxa na gestão, lembrete no app, alerta no copiloto |
| Acidente biológico de trabalhador | Atendimento | Caso no prontuário do trabalhador; contagem na gestão da unidade |
| Violência | Pedido discreto no app; notificação na equipe | Acolhimento na unidade; contagem agregada na gestão, sem caso identificável |

Auditoria: evolução, prescrição, reclassificação, notificação e publicação de campanha guardam autor, data e o critério quando houver recomendação automática.

LGPD: consentimento no primeiro acesso, acesso por papel, vínculo de cuidador explícito, anonimização irreversível na gestão. Conteúdo sigiloso do adolescente não aparece na conta do responsável.

---

## Fora desta especificação

Não define tecnologia, prazo nem desenho de tela além do comportamento. Não substitui os módulos da SMS nem o calendário vigente do Programa Municipal de Imunização. Não autoriza o app a prescrever, interpretar exame, classificar risco ou conduzir violência sexual. O manual de biossegurança não vira funcionalidade da pessoa atendida, salvo a orientação depois de um procedimento e o fluxo de acidente quando ela é a trabalhadora.
