# Spec Delta

## Purpose

O gestor publica campanha para um público. A vaga cai quando a pessoa se inscreve e volta se ela cancela.

## ADDED Requirements

### Requirement: Campanha publicada entra no app do público
Publicar uma campanha SHALL torná-la visível para quem está no público. A inscrição SHALL decrementar a vaga. O cancelamento SHALL devolver a vaga. A vaga MUST ser alterada de forma atômica no banco.

#### Scenario: Inscrição
- **WHEN** uma pessoa do público se inscreve numa campanha com vaga
- **THEN** a vaga disponível diminui uma unidade e a campanha continua no bloco do município, separada do evento pessoal
