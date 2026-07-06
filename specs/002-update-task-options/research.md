# Research: Opções de Atualizar Tarefas

## Decisões Técnicas

- **Decision**: Reutilizar o endpoint `PATCH /api/tasks` existente, expandindo-o para aceitar todos os campos editáveis (título, descrição, prioridade, data de vencimento) — e não apenas `status`.
- **Rationale**: O endpoint já existe e trata a lógica de atualização parcial via body JSON. Expandir seu escopo é a abordagem mais simples (KISS) e evita criar uma nova rota (`PUT /api/tasks/[id]`), mantendo a consistência com o código atual.
- **Alternatives considered**: Criar um endpoint `PUT /api/tasks/[id]` com parâmetro de rota dinâmico. Rejeitado para não introduzir estrutura de pastas extra e manter o padrão já estabelecido na feature 001.

---

- **Decision**: Modal de edição como componente `TaskEditModal.tsx` — renderizado sobre o board, controlado por estado no `TaskBoard.tsx`.
- **Rationale**: Evita navegação para uma nova página (o que causaria perda de contexto do board) e é o padrão UI mais comum para edição inline em aplicativos Kanban. Alinha-se com o critério SC-001 ("editar em menos de 15 segundos").
- **Alternatives considered**: Formulário de edição inline no próprio card ou página de detalhe da tarefa. Rejeitado: edição inline polui o card e reduz legibilidade; página de detalhe adiciona navegação desnecessária para um app pessoal.

---

- **Decision**: Alteração rápida de prioridade via `<select>` nativo no card, sem modal.
- **Rationale**: Um `<select>` nativo é a solução mais leve (zero dependências), acessível por padrão e atende ao critério SC-003 ("menos de 3 segundos sem abrir formulário adicional"). Evita biblioteca de UI externa.
- **Alternatives considered**: Dropdown customizado com botões de toggle. Rejeitado para manter o princípio de mínimo de bibliotecas externas do projeto.

---

- **Decision**: Validação de formulário no cliente (frontend), com validação duplicada no servidor (API route).
- **Rationale**: Valida imediatamente (SC-004: 100% de bloqueios de título vazio) sem round-trip de rede, melhorando a experiência. A validação no servidor garante integridade mesmo se o cliente for contornado.
- **Alternatives considered**: Validar apenas no servidor. Rejeitado pois adiciona latência desnecessária para erros previsíveis como campo obrigatório vazio.
