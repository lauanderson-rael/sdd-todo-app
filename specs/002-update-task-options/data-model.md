# Data Model: Opções de Atualizar Tarefas

## Entities

### Task (atualizada)
Entidade existente — nenhum campo novo é adicionado ao schema do banco de dados. Esta feature amplia quais campos são **editáveis via UI e API**, sem alterar a estrutura da tabela.

**Campos existentes**:
- `id` (INTEGER, Primary Key, Auto-increment) — **não editável**
- `title` (TEXT, Not Null) — **editável** ✅
- `description` (TEXT) — **editável** ✅
- `due_date` (TEXT, formato ISO 8601: YYYY-MM-DD) — **editável** ✅
- `priority` (TEXT, Not Null) — valores: `LOW`, `MEDIUM`, `HIGH` — **editável** ✅ (inline no card e via modal)
- `status` (TEXT, Not Null) — valores: `TODO`, `DOING`, `DONE` — **não editável por esta feature** (gerenciado pela feature 001)
- `created_at` (DATETIME, Default CURRENT_TIMESTAMP) — **não editável**

**Validation Rules (atualizadas)**:
- `title` não pode ser uma string vazia ou nula (validação no cliente e no servidor).
- `priority` deve ser obrigatoriamente um dos 3 valores permitidos: `LOW`, `MEDIUM`, `HIGH`.
- `due_date` pode ser nulo (tarefa sem prazo) ou uma data válida no formato `YYYY-MM-DD`.
- Operação de edição é atômica: todos os campos enviados são persistidos juntos ou nenhum é (em caso de erro).

**No schema migration required**: A tabela `tasks` já contém todos os campos necessários. Esta feature apenas estende a API e a UI para suportar a edição desses campos.
