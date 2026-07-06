# Tasks: Gerenciador de Tarefas Diárias

**Input**: Design documents from `/specs/001-daily-task-manager/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, quickstart.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Initialize Next.js project with TypeScript and minimal dependencies (no external heavy libraries) in root directory
- [x] T002 Limpar boilerplate do Next.js (apagar conteúdos desnecessários do `src/app/page.tsx` e `src/app/globals.css`)
- [x] T003 Instalar `better-sqlite3` e suas tipagens para o banco de dados

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 Criar arquivo de tipagem de dados `src/types/index.ts` contendo a interface `Task` com base no `data-model.md`
- [x] T005 [P] Configurar inicialização e conexão do banco de dados SQLite usando `better-sqlite3` em `src/lib/db.ts`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Gerenciar Status da Tarefa (Priority: P1) 🎯 MVP

**Goal**: Permitir que o usuário crie tarefas e as mova entre "A Fazer", "Fazendo" e "Feito".

**Independent Test**: Pode ser testado criando uma tarefa e alterando seu status, verificando se ela reflete o status correto.

### Implementation for User Story 1

- [x] T006 [US1] Criar endpoints de API para listar, criar e atualizar status de tarefas em `src/app/api/tasks/route.ts`
- [x] T007 [P] [US1] Criar componente visual de cartão de tarefa em `src/components/TaskCard.tsx`
- [x] T008 [P] [US1] Criar componente visual de coluna do Kanban em `src/components/TaskColumn.tsx`
- [x] T009 [US1] Criar componente do quadro Kanban `src/components/TaskBoard.tsx` (que gerencia o estado e exibe as colunas e os cards) (depende de T007 e T008)
- [x] T010 [US1] Adicionar formulário de criação de tarefas (modal ou inline) integrado ao `TaskBoard.tsx` ou em componente separado `src/components/TaskForm.tsx`
- [x] T011 [US1] Atualizar `src/app/page.tsx` para renderizar o `TaskBoard` e exibir a interface Kanban inicial
- [x] T012 [US1] Integrar o `TaskBoard` e interações de drag-and-drop ou cliques com os endpoints da API (fetch) para persistir as mudanças de status no banco

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently. O Kanban básico deve funcionar.

---

## Phase 4: User Story 2 - Filtrar Tarefas (Priority: P2)

**Goal**: Permitir que o usuário filtre as tarefas por data, prioridade ou status.

**Independent Test**: Pode ser testado criando tarefas com diferentes atributos e aplicando os filtros, verificando se a lista se adequa.

### Implementation for User Story 2

- [x] T013 [P] [US2] Criar componente de filtros (barra superior com selects/inputs para Data, Prioridade e Status) em `src/components/TaskFilters.tsx`
- [x] T014 [US2] Atualizar o endpoint da API em `src/app/api/tasks/route.ts` para aceitar query parameters e filtrar tarefas direto no SQLite
- [x] T015 [US2] Atualizar o `src/components/TaskBoard.tsx` e o `src/app/page.tsx` para gerenciar o estado dos filtros e enviá-los nas requisições à API

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently. A filtragem deve atualizar o painel visualmente.

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T016 [P] Melhorar estilo global e responsividade em `src/app/globals.css`
- [x] T017 [P] Adicionar mensagens de feedback ao usuário (toast/alert) para ações de erro (ex: falha ao criar tarefa ou ao mudar status)
- [x] T018 Validar todos os cenários presentes no arquivo `quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### Parallel Opportunities

- Todos os componentes de UI (TaskCard, TaskColumn) podem ser criados em paralelo na User Story 1.
- O Setup do Next.js e instalação das bibliotecas podem acontecer antes de qualquer codificação de UI.
