# Design

## Context

A estação ainda não tem código. Ver `proposal.md`. Next.js em tela larga. O profissional já entra com papel derivado do CBO, criado na change `app-gestao`.

## Goals / Non-Goals

**Goals:**

- Criar paciente na unidade do profissional e convidar sem duplicar CPF.
- Fila da equipe independente da sessão do app.
- Conduta limitada ao papel.

**Non-Goals:**

- Criar profissional ou administrador.
- Ver paciente de outra unidade.
- Publicar campanha ou abrir painel agregado.

## Decisions

1. **Unidade do profissional é a unidade gravada.** O cliente não escolhe outra unidade.
2. **Convite é um usuário `convite_pendente`.** A ligação exige o e-mail já gravado e o CPF da ficha no momento da senha.
3. **“Já cadastrado” é a única resposta fora da unidade.** Sem nome da outra unidade e sem prontuário.
4. **Prescrição medicamentosa é recusada na API para quem não é `medicina`.** A tela esconde a ação; a API é a barreira.
5. **322205 e 322230 compartilham o papel `enfermagem` e não recebem a assinatura do 223505.** A distinção é o CBO, não um papel novo.

## Risks / Trade-offs

- [Dois profissionais da mesma unidade cadastram o mesmo CPF ao mesmo tempo] → a segunda escrita encontra a ficha e abre edição, não cria outra.
- [Convite reenviado] → reenvio atualiza o convite pendente da mesma ficha, sem segundo usuário.
