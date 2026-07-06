# Data Model: Gerenciador de Tarefas Diárias

## Entities

### Task
Representa uma tarefa no sistema.

**Fields**:
- `id` (INTEGER, Primary Key, Auto-increment)
- `title` (TEXT, Not Null) - O título da tarefa.
- `description` (TEXT) - Detalhes opcionais da tarefa.
- `due_date` (TEXT) - Data de prazo (formato ISO 8601: YYYY-MM-DD).
- `priority` (TEXT, Not Null) - Valores permitidos: `LOW`, `MEDIUM`, `HIGH`.
- `status` (TEXT, Not Null) - Valores permitidos: `TODO`, `DOING`, `DONE`.
- `created_at` (DATETIME, Default CURRENT_TIMESTAMP)

**Validation Rules**:
- O `title` não pode ser uma string vazia.
- `status` deve obrigatoriamente corresponder aos 3 estágios.
- `priority` deve obrigatoriamente ser um dos 3 níveis.

**State Transitions**:
- Não há bloqueios de transição. Uma tarefa pode mudar de qualquer `status` para qualquer outro.
