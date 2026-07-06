# Tasks: Opções de Atualizar Tarefas

**Input**: Design documents from `/specs/002-update-task-options/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, quickstart.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Preparar a infraestrutura compartilhada que todas as user stories dependem antes de qualquer implementação.

**⚠️ CRITICAL**: Nenhuma user story pode começar até que esta fase esteja completa.

- [X] T001 Expandir o endpoint `PATCH /api/tasks` em `src/app/api/tasks/route.ts` para aceitar e persistir os campos editáveis: `title`, `description`, `priority` e `due_date` — mantendo retrocompatibilidade com o campo `status` existente
- [X] T002 Adicionar validação no servidor (API route): bloquear atualização com `title` vazio e retornar `400 Bad Request`; retornar `404 Not Found` se o `id` não existir no banco
- [X] T003 [P] Atualizar `src/types/index.ts` com o tipo `UpdateTaskPayload` representando os campos aceitos pelo endpoint expandido

**Checkpoint**: API pronta — as user stories podem ser implementadas em paralelo a partir daqui.

---

## Phase 2: User Story 1 - Editar Dados Completos de uma Tarefa (Priority: P1) 🎯 MVP

**Goal**: Permitir que o usuário edite título, descrição, prioridade e data de vencimento de uma tarefa existente via um formulário modal pré-preenchido.

**Independent Test**: Pode ser testado abrindo o modal de edição de uma tarefa, alterando qualquer campo e confirmando que as mudanças persistem após salvar (Cenário 1 do quickstart.md).

### Implementation for User Story 1

- [X] T004 [P] [US1] Criar o componente `src/components/TaskEditModal.tsx` — modal com formulário pré-preenchido contendo campos: Título (obrigatório), Descrição (opcional), Prioridade (select), Data de Vencimento (input date opcional)
- [X] T005 [P] [US1] Adicionar botão "Editar" (ícone lápis ou label) no componente `src/components/TaskCard.tsx` que aciona o callback `onEdit`
- [X] T006 [US1] Atualizar `src/components/TaskBoard.tsx` para: (1) gerenciar o estado do modal de edição (`editingTask: Task | null`); (2) implementar o handler `handleEdit(task)` que abre o modal; (3) implementar o handler `handleSave(updatedTask)` que chama o endpoint `PATCH /api/tasks` e atualiza o estado local sem reload (depende de T004 e T005)
- [X] T007 [US1] Adicionar validação no cliente em `TaskEditModal.tsx`: bloquear submissão com título vazio e exibir mensagem de erro inline ("Título é obrigatório")
- [X] T008 [US1] Implementar ação de cancelar edição no `TaskEditModal.tsx`: fechar o modal sem salvar, descartando todas as alterações pendentes

**Checkpoint**: User Story 1 totalmente funcional. O formulário modal de edição deve abrir, validar, salvar e fechar corretamente. Validar com Cenários 1, 2 e 3 do quickstart.md.

---

## Phase 3: User Story 2 - Alteração Rápida de Prioridade Inline (Priority: P2)

**Goal**: Permitir que o usuário altere a prioridade de uma tarefa diretamente no card, sem abrir o formulário completo de edição.

**Independent Test**: Pode ser testado selecionando uma prioridade diferente no seletor do card e verificando que o badge de prioridade muda imediatamente, sem abrir o modal (Cenário 4 do quickstart.md).

### Implementation for User Story 2

- [X] T009 [US2] Substituir o badge estático de prioridade em `src/components/TaskCard.tsx` por um `<select>` nativo com as opções `LOW`, `MEDIUM`, `HIGH` exibindo o valor atual — que aciona o callback `onPriorityChange` ao alterar (depende da interface do TaskCard já atualizada em T005)
- [X] T010 [US2] Implementar o handler `handlePriorityChange(taskId, newPriority)` em `src/components/TaskBoard.tsx` que chama o endpoint `PATCH /api/tasks` com o novo valor de prioridade e atualiza o estado local imediatamente — sem recarregar a página
- [X] T011 [US2] Garantir que a mudança de prioridade inline atualize a lista de tarefas visível caso haja um filtro de prioridade ativo em `TaskBoard.tsx` (integração com o estado de filtros existente da feature 001)

**Checkpoint**: User Story 2 totalmente funcional. A alteração rápida de prioridade deve funcionar sem abrir modal. Validar com Cenários 4 e 5 do quickstart.md.

---

## Phase 4: User Story 3 - Alterar Data de Vencimento (Priority: P3)

**Goal**: Garantir que a data de vencimento seja editável (via modal da US1) e que a remoção da data seja suportada, com impacto correto nos filtros por data.

**Independent Test**: Pode ser testado editando a data de vencimento de uma tarefa (ou removendo-a) via modal e verificando que o filtro de data exibe a tarefa corretamente para a nova data (Cenários 1 e 5 do quickstart.md).

### Implementation for User Story 3

- [X] T012 [US3] Verificar que o campo `due_date` no `TaskEditModal.tsx` permite selecionar uma nova data OU limpar a data existente (valor `null`/`""`) — ajustar se necessário após implementação da US1
- [X] T013 [US3] Garantir que ao salvar uma tarefa com `due_date` nula/vazia via `PATCH /api/tasks`, o banco de dados persista o valor como `NULL` e a tarefa seja exibida sem data no card
- [X] T014 [US3] Validar que a alteração de data via modal atualiza corretamente a exibição e os resultados do filtro de data existente (feature 001) em `TaskBoard.tsx` sem necessidade de reload

**Checkpoint**: Todas as 3 user stories estão funcionais. Validar Cenário 6 (persistência pós-reload) do quickstart.md.

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Melhorias visuais, feedback ao usuário e validação final dos cenários.

- [X] T015 [P] Estilizar o componente `TaskEditModal.tsx` em `src/app/globals.css` — garantir consistência visual com o restante da aplicação (overlay de fundo, animação de abertura/fechamento, botões Salvar/Cancelar alinhados ao design system existente)
- [X] T016 [P] Adicionar feedback visual de loading no botão "Salvar" do modal durante a requisição ao endpoint, prevenindo cliques duplos
- [X] T017 [P] Adicionar feedback de erro ao usuário (toast/alert inline) caso o endpoint `PATCH /api/tasks` retorne erro inesperado (500), sem fechar o modal
- [X] T018 Validar todos os 6 cenários presentes no arquivo `specs/002-update-task-options/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Sem dependências — iniciar imediatamente
- **User Stories (Phases 2, 3, 4)**: Dependem da conclusão da Phase 1 (Setup) — **BLOQUEADAS** até T001, T002, T003 estarem completas
- **US2 (Phase 3)**: Pode começar em paralelo com US1 (Phase 2), mas T009 depende da assinatura do `TaskCard` atualizada em T005
- **US3 (Phase 4)**: Pode ser executada em paralelo com US2, mas depende do modal criado em T004 (US1)
- **Polish (Phase N)**: Depende de todas as user stories estarem completas

### Parallel Opportunities

- T003 (tipos) pode rodar em paralelo com T001 e T002 (API)
- T004 (modal) e T005 (botão no card) podem rodar em paralelo entre si
- T015, T016, T017 (polish) podem rodar em paralelo entre si
- US2 e US3 podem começar após US1 estar concluída, sem bloquear entre si

### Within Each User Story

- API (T001, T002) → Componentes (T004, T005) → Integração (T006, T007, T008)
- Cada user story deve ser testável de forma independente ao término de sua phase
