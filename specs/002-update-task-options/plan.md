# Implementation Plan: Opções de Atualizar Tarefas

**Branch**: `002-update-task-options` | **Date**: 2026-07-06 | **Spec**: [specs/002-update-task-options/spec.md](spec.md)

**Input**: Feature specification from `/specs/002-update-task-options/spec.md`

## Summary

Estender a aplicação Next.js + SQLite existente (feature 001) para suportar a edição completa dos dados de uma tarefa. A feature adiciona: (1) um modal de edição com formulário pré-preenchido para título, descrição, prioridade e data de vencimento; (2) alteração rápida de prioridade inline no card; (3) expansão do endpoint `PATCH /api/tasks` para processar todos os campos editáveis — sem alterar o schema do banco de dados.

## Technical Context

**Language/Version**: TypeScript

**Primary Dependencies**: Next.js (App Router), better-sqlite3 — mesmas da feature 001, sem novas dependências

**Storage**: SQLite local (`tasks.db`) — schema existente, sem migrations necessárias

**Testing**: Jest + React Testing Library — mesmos da feature 001

**Target Platform**: Navegador Web (Desktop/Mobile web)

**Project Type**: Web application (extensão de feature existente)

**Performance Goals**: Alterações refletidas em menos de 1 segundo após confirmação (SC-002); edição rápida de prioridade em menos de 3 segundos (SC-003)

**Constraints**: Nenhuma biblioteca externa adicional. Reutilizar o endpoint `PATCH /api/tasks` existente.

**Scale/Scope**: Ferramenta de produtividade pessoal — mesma escala da feature 001.

## Constitution Check

*GATE: Passou. Esta feature é uma extensão incremental e não adiciona complexidade arquitetural. Reutiliza o endpoint existente, não cria novos padrões, mantém o princípio KISS e DRY. Nenhuma violação identificada.*

## Project Structure

### Documentation (this feature)

```text
specs/002-update-task-options/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── checklists/
│   └── requirements.md  # Quality checklist
└── tasks.md             # Phase 2 output (/speckit.tasks)
```

### Source Code (repository root)

Arquivos **modificados** (já existem da feature 001):

```text
src/
├── app/
│   └── api/
│       └── tasks/
│           └── route.ts          # MODIFY: expandir PATCH para aceitar title, description, priority, due_date
├── components/
│   ├── TaskCard.tsx               # MODIFY: adicionar seletor de prioridade inline + botão "Editar"
│   ├── TaskBoard.tsx              # MODIFY: gerenciar estado do modal de edição + handler onEdit
│   └── TaskForm.tsx               # MODIFY (opcional): extrair lógica de formulário compartilhada
└── types/
    └── index.ts                   # MODIFY: adicionar tipo UpdateTaskPayload (se necessário)
```

Arquivos **novos**:

```text
src/
└── components/
    └── TaskEditModal.tsx           # NEW: modal de edição com formulário pré-preenchido
```

**Structure Decision**: A feature não altera a estrutura de pastas existente. O único arquivo novo é `TaskEditModal.tsx` — um componente de modal reutilizável controlado pelo `TaskBoard.tsx`. O endpoint `PATCH /api/tasks` é expandido para aceitar campos adicionais no body, mantendo compatibilidade retroativa (o campo `status` continua funcionando normalmente).

## API Contract Changes

### `PATCH /api/tasks` — Expansão do contrato existente

**Antes (feature 001)**:
```json
{ "id": 1, "status": "DOING" }
```

**Depois (feature 002)** — aceita qualquer combinação dos campos editáveis:
```json
{
  "id": 1,
  "title": "Título atualizado",
  "description": "Nova descrição",
  "due_date": "2026-07-15",
  "priority": "HIGH"
}
```

**Regras**:
- `id` é sempre obrigatório.
- Pelo menos um campo editável deve ser informado.
- `title` não pode ser string vazia se informado.
- `status` continua sendo atualizado normalmente quando fornecido (retrocompatibilidade).
- Resposta: objeto `Task` completo atualizado.

**Códigos de resposta**:
- `200 OK` — atualização realizada com sucesso
- `400 Bad Request` — `id` ausente, `title` vazio, ou nenhum campo editável fornecido
- `404 Not Found` — tarefa com o `id` fornecido não existe
- `500 Internal Server Error` — falha na operação de banco de dados
