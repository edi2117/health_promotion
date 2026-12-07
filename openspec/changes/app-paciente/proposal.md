# Proposal

## Why

A pessoa precisa entrar no próprio cuidado sem ver a fila do município. Hoje a spec das três aplicações está num arquivo só, e o cadastro do paciente se mistura com o da equipe e o da gestão.

## What Changes

- Separa o app do paciente das outras duas aplicações.
- A pessoa cria a própria ficha no app, com CPF, e entra numa conta que mostra só ela.
- O cartão, a consulta pedida, a lista de prescrição, o calendário de vacina e o evento pessoal passam a ser capacidades deste app.
- CPF já cadastrado pela equipe não abre a ficha: o acesso chega por convite.

## Capabilities

### New Capabilities

- `autocadastro`: a pessoa cria a própria ficha e a conta de cidadão.
- `cartao-paciente`: cartão, contato e histórico familiar da pessoa autenticada.
- `consultas-paciente`: lista, calendário e pedido de consulta.
- `prescricoes-paciente`: lista do que foi assinado pela equipe, sem ação clínica.
- `vacinas-paciente`: vacinas aplicadas e calendário das próximas.
- `eventos-paciente`: compromisso da pessoa, separado da campanha do município.

### Modified Capabilities

- (nenhuma — `openspec/specs/` está vazio)

## Impact

- Cliente Next.js do paciente, rotas `/cadastrar` e `/cadastro`, mais as abas de consulta, prescrição, vacina e evento.
- API de cidadão: cria paciente e usuário `cidadao` no autocadastro; lê só o prontuário dessa conta.
- Não cria profissional, administrador nem paciente de outra pessoa.
