# Proposal

## Why

Profissional clínico e administrador precisam nascer fora do app do paciente, com CBO fechado e sem caminho de volta ao prontuário. A gestão estava no mesmo texto das outras duas aplicações.

## What Changes

- Separa a aplicação de gestão.
- O papel `gestao` cria profissional clínico escolhendo um CBO da tabela TISS da CABERGS. Papel e conselho saem do código.
- O mesmo papel cria administrador (`gestao`, `vigilancia`, `gestao_unidade`). Os dois últimos não abrem tela de cadastro.
- Painel, mapa e campanha continuam sem nome de pessoa. Não há rota de paciente.

## Capabilities

### New Capabilities

- `profissionais`: cadastro do profissional clínico a partir do catálogo CBO.
- `administradores`: cadastro dos três papéis administrativos.
- `painel`: indicadores e mapa agregado, sem identificador de cidadão.
- `campanhas`: publicar campanha para o público, com vaga que cai na inscrição.

### Modified Capabilities

- (nenhuma — `openspec/specs/` está vazio)

## Impact

- Cliente Next.js de gestão, rotas `/cadastros/profissionais`, `/cadastros/administradores` e `/cadastros/usuarios`.
- Catálogo `cadastros/cbo-cabergs-tiss-2021.csv` (83 códigos).
- API deriva papel e conselho do CBO e recusa qualquer consulta de paciente nesta aplicação.
