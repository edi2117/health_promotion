# Especificação dos cadastros

Toda Saúde Municipal IA. Primeira fatia das três aplicações: usuário, paciente, profissional clínico e administrador.

O que cada tela faz no cuidado continua em [ESPECIFICACOES-DAS-APLICACOES.md](ESPECIFICACOES-DAS-APLICACOES.md). A stack continua em [ESPECIFICACAO-TECNICA.md](ESPECIFICACAO-TECNICA.md). Esta fatia vem antes da fila, do cartão e da campanha. Sem estas quatro fichas não há quem entre no sistema.

O produto nasce vazio. O primeiro administrador entra por semente no Keycloak, fora das telas. A partir dele, o resto nasce pelas portas abaixo.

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

## 1. Quatro fichas, um login

| Ficha | O que é | Onde nasce |
| --- | --- | --- |
| Usuário | A conta: e-mail, senha, tipo e situação | Junto com a ficha que ela abre. Não tem tela própria de “criar usuário” |
| Paciente | A pessoa do cuidado | No app, por ela mesma, ou no atendimento, por um profissional |
| Profissional clínico | Quem atende, com um CBO da tabela | Na gestão, por um administrador de papel `gestao` |
| Administrador | Quem abre profissional e administrador | Na gestão, pelo mesmo papel `gestao` |

A gestão não cadastra paciente e não lista paciente. O agregado sem nome, já fechado na especificação técnica, permanece.

Ninguém apaga ficha. Inativar guarda o motivo e tira o acesso. O prontuário que já existir continua para auditoria.

---

## 2. Usuário

Campos: identificador, identificador no Keycloak, e-mail único, nome, tipo (`cidadao`, `profissional`, `administrador`), situação (`convite_pendente`, `ativo`, `bloqueado`).

O tipo aponta para uma ficha só. Cidadão aponta para um paciente. Profissional aponta para um profissional clínico. Administrador aponta para um administrador.

| Ação | Quem |
| --- | --- |
| Nasce com o autocadastro | A própria pessoa, no app |
| Nasce com o paciente feito pela equipe, se houver convite | O profissional, no atendimento |
| Nasce com o profissional ou com o administrador | O papel `gestao` |
| Bloquear e reativar | O papel `gestao`, para profissional e administrador. O profissional bloqueia só o convite do paciente que ele cadastrou e que ainda não entrou |
| Trocar a própria senha | O dono da conta |
| Listar | A gestão lista profissional e administrador. O atendimento não lista contas. O app mostra a própria |

E-mail repetido recusa a criação e diz qual tipo de conta já usa aquele e-mail, sem abrir a ficha alheia.

---

## 3. Paciente

### 3.1 Campos

Nome, data de nascimento, CPF, telefone, e-mail, endereço (logradouro, número, bairro, município), CNS opcional, tipo sanguíneo opcional, foto opcional, origem (`autocadastro` ou `equipe`), situação (`ativo` ou `inativo`), unidade opcional, profissional responsável opcional.

CPF é obrigatório nas duas portas. A validação é o dígito. Não há consulta à Receita. CPF repetido não cria segunda ficha: vale a regra de encontro da seção 6.

CNS, quando preenchido, também é único.

### 3.2 Porta do app

Rota `/cadastrar`, antes do login.

A pessoa informa nome, nascimento, CPF, telefone, e-mail, senha e endereço. A API cria o paciente com origem `autocadastro`, situação `ativo`, sem unidade e sem profissional responsável, e cria o usuário `cidadao` já `ativo`.

Em seguida ela entra no próprio cadastro (`/cadastro`) e pode corrigir contato, endereço, foto e tipo sanguíneo. CNS fica visível se existir, em leitura. Unidade e profissional responsável ficam vazios até a equipe vincular.

### 3.3 Porta do atendimento

Rota `/pacientes/novo`, com qualquer profissional ativo.

O profissional informa os mesmos dados civis, sem senha. A unidade gravada é a unidade dele. O profissional responsável inicial é ele. Origem `equipe`. O paciente ainda não tem usuário.

O profissional pode marcar “enviar convite”. O convite grava o e-mail, cria usuário `cidadao` em `convite_pendente` e manda um link de definir senha. Sem convite, a ficha existe e o app daquela pessoa ainda não abre.

Busca no atendimento: nome ou CPF, restrita à unidade do profissional. Fora da unidade, a resposta é “já cadastrado”, sem nome da outra unidade e sem o prontuário.

Editar: contato, endereço, CNS, tipo sanguíneo, foto, profissional responsável (outro profissional da mesma unidade). Inativar pede motivo. Reativar é da mesma unidade.

### 3.4 O que o paciente não faz

Não cria outro paciente. Não vê lista de pacientes. Não escolhe CBO, conselho nem papel. O vínculo de cuidador, já descrito na especificação funcional, continua sendo feito pela equipe numa fatia seguinte. Nesta fatia a conta do app é uma pessoa só: a dona do CPF.

---

## 4. Profissional clínico

### 4.1 Catálogo

O CBO é escolhido numa lista fechada. A lista semeada é a tabela “CBO’s — Versão Padrão TISS 3.0”, referência junho de 2021, publicada pela CABERGS em [CBO.pdf](https://www.cabergs.org.br/downloads/CBO.pdf). O arquivo [cadastros/cbo-cabergs-tiss-2021.csv](cadastros/cbo-cabergs-tiss-2021.csv) guarda os 83 códigos únicos, com a descrição da primeira ocorrência de cada código.

Código fora dessa lista é recusado. Texto livre no lugar do código é recusado.

### 4.2 Papel e conselho, derivados do código

Quem cadastra escolhe o CBO. O papel e o conselho saem do código. Não há campo solto de papel.

| Código | Papel | Conselho |
| --- | --- | --- |
| 2251, 2252 e 2253 | `medicina` | CRM |
| 223505, 322205 e 322230 | `enfermagem` | COREN |
| 2232 | `odontologia` | CRO |
| 223605 e 223905 | `apoio` | CREFITO |
| 223810 | `apoio` | CRFa |
| 251510 | `apoio` | CRP |
| 223710 | `apoio` | CRN |

Prescrição medicamentosa, já fechada, continua só em `medicina`. Conduta de enfermagem prevista em protocolo continua no CBO 223505. Técnico (322205) e auxiliar (322230) entram com papel `enfermagem` e não assinam prescrição nem a conduta do enfermeiro. Odontologia e apoio têm conta, unidade e busca de paciente nesta fatia. A conduta clínica deles fica para a spec do atendimento.

Serviço social está na especificação funcional e não está neste PDF. Esta fatia não inventa o código. O papel `servico_social` não nasce enquanto o catálogo não tiver uma fonte para ele.

### 4.3 Campos e ações

Nome, e-mail, CBO, número do conselho, UF do conselho, unidade, equipe, microárea, situação.

Criar, editar, inativar e reativar: papel `gestao`, na gestão, rota `/cadastros/profissionais`.

Criar grava o profissional e o usuário `profissional` em `convite_pendente`, com o papel derivado. A pessoa define a senha pelo convite e a conta passa a `ativo`.

Inativar bloqueia o usuário junto. A ficha permanece.

Um profissional não cria outro profissional. Não altera o próprio CBO nem a própria unidade.

---

## 5. Administrador

Campos: nome, e-mail, papel (`gestao`, `vigilancia` ou `gestao_unidade`), situação.

Sem CBO e sem conselho.

| Papel | O que esta fatia abre |
| --- | --- |
| `gestao` | Criar, editar, inativar e reativar profissional e administrador. Listar os usuários desses dois tipos |
| `vigilancia` | Conta criada. As telas de cadastro não abrem. O painel agregado continua na spec de gestão |
| `gestao_unidade` | Conta criada. As telas de cadastro não abrem. O bloco agregado da unidade continua na spec de gestão |

Rotas: `/cadastros/administradores` e `/cadastros/usuarios`. A lista de usuários mostra tipo, e-mail, papel ou CBO, unidade e situação. Não mostra paciente.

O papel `gestao` não edita o próprio papel e não inativa a si mesmo. O último `gestao` ativo não pode ser inativado.

---

## 6. Encontro pelo CPF

As duas portas do paciente caem na mesma ficha.

| Situação | O que a API faz |
| --- | --- |
| CPF novo | Cria a ficha pela porta que chamou |
| CPF já tem ficha e já tem usuário ativo | Recusa e pede para entrar com a conta existente. Não mostra dados clínicos |
| CPF já tem ficha da equipe e não tem usuário | O autocadastro não abre a ficha. A tela diz que o cadastro já existe na unidade e que o acesso chega por convite |
| Profissional encontra CPF da própria unidade | Abre a ficha existente em edição. Não duplica |
| Profissional encontra CPF de outra unidade | Recusa com “já cadastrado”, sem a outra ficha |

O convite só liga a conta ao paciente se o e-mail do convite for o e-mail gravado na ficha e o CPF informado na definição da senha for o CPF da ficha.

---

## 7. Auditoria

Cada criação, edição, inativação, reativação, convite e bloqueio grava quem fez, quando, a ficha e o campo alterado. O valor antigo de senha não entra. CPF entra mascarado no log de aplicação. A trilha fica na API, não no cliente.

---

## 8. Aceite desta fatia

1. Uma pessoa se cadastra no app com CPF novo e entra no próprio cadastro, sem ver outra pessoa.
2. Um profissional cria um paciente na própria unidade, sem senha, e o encontra pela busca da unidade.
3. O convite desse paciente cria a conta só depois que o CPF informado coincide com a ficha.
4. O mesmo CPF nas duas portas não gera duas fichas.
5. Um administrador `gestao` cria um profissional escolhendo um CBO da lista. O papel e o conselho aparecem sozinhos, coerentes com a tabela da seção 4.2.
6. Código fora do CSV é recusado.
7. `vigilancia` e `gestao_unidade` não abrem as telas de cadastro.
8. A gestão não tem rota de paciente.
9. Inativar profissional impede o login e conserva a ficha.
10. Serviço social não aparece no formulário.
