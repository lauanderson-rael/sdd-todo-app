# Feature Specification: Opções de Atualizar Tarefas

**Feature Branch**: `002-update-task-options`

**Created**: 2026-07-06

**Status**: Draft

**Input**: User description: "Opcões de atualizar tarefas"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Editar Dados de uma Tarefa (Priority: P1)

Como usuário, quero poder editar o título, a descrição, a data de vencimento e a prioridade de uma tarefa existente, para que eu possa corrigir informações ou adaptar a tarefa conforme minha agenda muda.

**Why this priority**: É a funcionalidade central de atualização — sem ela o usuário precisaria excluir e recriar tarefas toda vez que algo muda, o que seria inviável.

**Independent Test**: Pode ser testado abrindo uma tarefa existente, alterando qualquer campo (ex.: título) e confirmando que a alteração persiste após salvar.

**Acceptance Scenarios**:

1. **Given** que o usuário está visualizando uma tarefa existente, **When** ele clica em "Editar", **Then** um formulário de edição é exibido com os valores atuais da tarefa pré-preenchidos.
2. **Given** que o formulário de edição está aberto, **When** o usuário altera o título e confirma a edição, **Then** a tarefa exibe o novo título em todas as visualizações.
3. **Given** que o formulário de edição está aberto, **When** o usuário tenta salvar com o campo de título vazio, **Then** uma mensagem de erro é exibida e a edição não é concluída.
4. **Given** que o usuário editou os campos de uma tarefa, **When** ele cancela a edição, **Then** nenhuma alteração é aplicada à tarefa original.

---

### User Story 2 - Alterar a Prioridade de uma Tarefa (Priority: P2)

Como usuário, quero alterar rapidamente a prioridade de uma tarefa (Alta, Média ou Baixa) sem precisar abrir o formulário completo de edição, para que eu possa reagir rapidamente a mudanças de urgência.

**Why this priority**: Reclassificar prioridades é uma ação frequente no gerenciamento diário; torná-la rápida reduz a fricção e aumenta a produtividade.

**Independent Test**: Pode ser testado selecionando uma nova prioridade diretamente no card da tarefa e verificando se a mudança é refletida imediatamente na interface e nos filtros.

**Acceptance Scenarios**:

1. **Given** que uma tarefa tem prioridade "Baixa", **When** o usuário seleciona "Alta" no seletor de prioridade do card, **Then** a tarefa passa a exibir prioridade "Alta" sem exigir etapas adicionais.
2. **Given** que o filtro de prioridade "Alta" está ativo, **When** o usuário altera uma tarefa de "Baixa" para "Alta", **Then** a tarefa aparece imediatamente na lista filtrada.
3. **Given** que uma tarefa tem prioridade "Alta", **When** o usuário seleciona "Alta" novamente, **Then** nenhuma alteração é realizada e nenhum erro é exibido.

---

### User Story 3 - Alterar a Data de Vencimento de uma Tarefa (Priority: P3)

Como usuário, quero poder redefinir a data de vencimento de uma tarefa existente, para que eu possa reagendar atividades sem perder o histórico da tarefa.

**Why this priority**: Reagendar é uma necessidade comum, mas pode ser tratada dentro do formulário de edição geral; merece destaque por impactar a ordenação e os filtros por data.

**Independent Test**: Pode ser testado alterando a data de vencimento de uma tarefa e verificando se a tarefa passa a ser exibida corretamente quando filtrada pela nova data.

**Acceptance Scenarios**:

1. **Given** que o formulário de edição está aberto, **When** o usuário seleciona uma nova data de vencimento e salva, **Then** a tarefa passa a exibir a nova data.
2. **Given** que o filtro de data está ativo para uma data específica, **When** o usuário move a data de vencimento de uma tarefa para essa data, **Then** a tarefa passa a aparecer na lista filtrada por aquela data.
3. **Given** que o formulário de edição está aberto, **When** o usuário remove a data de vencimento e salva, **Then** a tarefa passa a ser exibida sem data de prazo definida.

---

### Edge Cases

- O que acontece se o usuário tentar salvar uma edição com o campo "Título" em branco? (O sistema deve exibir uma mensagem de erro e bloquear o salvamento.)
- O que ocorre se dois ou mais campos forem alterados simultaneamente no formulário de edição? (Todas as alterações válidas devem ser salvas em uma única operação.)
- O que acontece se o usuário fechar o navegador acidentalmente com o formulário de edição aberto? (As alterações não salvas devem ser descartadas; a tarefa original deve permanecer inalterada.)
- O que ocorre se a nova data de vencimento for anterior à data atual? (O sistema deve permitir datas passadas, mas deve destacar visualmente a tarefa como atrasada.)

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O sistema DEVE permitir que o usuário edite o título, a descrição, a prioridade e a data de vencimento de qualquer tarefa existente.
- **FR-002**: O sistema DEVE exibir os valores atuais da tarefa pré-preenchidos no formulário de edição antes que o usuário faça qualquer alteração.
- **FR-003**: O sistema DEVE impedir o salvamento de uma tarefa com título vazio, exibindo uma mensagem de erro clara.
- **FR-004**: O sistema DEVE aplicar todas as alterações de uma edição em uma única operação atômica (salvar tudo ou nada).
- **FR-005**: O sistema DEVE permitir que o usuário cancele a edição a qualquer momento sem aplicar nenhuma alteração à tarefa.
- **FR-006**: O sistema DEVE permitir a alteração rápida de prioridade diretamente no card da tarefa, sem necessidade de abrir o formulário completo.
- **FR-007**: O sistema DEVE refletir as atualizações de dados (título, prioridade, data) imediatamente na interface após o salvamento, sem exigir recarga manual da página.
- **FR-008**: O sistema DEVE manter a consistência dos filtros ativos após uma edição, atualizando a lista de tarefas exibida conforme os novos dados da tarefa editada.

### Key Entities

- **Tarefa (Task)**: Entidade central atualizada por este feature. Atributos editáveis: Título, Descrição, Data de Vencimento, Prioridade (Alta/Média/Baixa). Atributo não editável por este feature: Status (gerenciado pelo feature 001) e ID.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Usuários conseguem editar e salvar uma tarefa existente em menos de 15 segundos a partir do clique em "Editar".
- **SC-002**: As alterações realizadas em uma tarefa são refletidas imediatamente na interface (menos de 1 segundo) após a confirmação do salvamento.
- **SC-003**: A alteração rápida de prioridade (via card) é concluída em menos de 3 segundos sem abertura de formulário adicional.
- **SC-004**: 100% das edições com título vazio são bloqueadas, com exibição de mensagem de erro antes do envio.
- **SC-005**: Após uma edição, os filtros ativos atualizam a lista de tarefas com 100% de precisão em relação aos novos dados da tarefa.

## Assumptions

- A edição completa de uma tarefa (todos os campos editáveis) ocorre em um formulário modal ou página de detalhes — a escolha de UI é uma decisão de implementação.
- A alteração rápida de prioridade está disponível diretamente no card da tarefa na visualização principal (board Kanban ou lista).
- A edição do campo "Status" (A Fazer / Fazendo / Feito) já é tratada pela feature 001 e está fora do escopo desta spec.
- Não há necessidade de histórico de versões ou auditoria de alterações para o MVP.
- A operação de edição é sempre iniciada pelo próprio usuário; não há edição colaborativa em tempo real no escopo atual.
