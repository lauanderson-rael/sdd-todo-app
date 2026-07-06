# SDD Todo App 

Gerenciador de tarefas construído com Next.js + TypeScript + SQLite.

> Projeto desenvolvido seguindo a metodologia **SDD (Specify-Driven Development)** com o [Spec-kit](https://github.com/github/spec-kit) — cada funcionalidade é especificada, planejada e implementada a partir de documentos formais em `specs/`.

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-blue?style=flat-square)
## Funcionalidades

### Feature 001 — Daily Task Manager
- Criar tarefas com título, descrição, prioridade e data de vencimento
- Organizar tarefas por status (A Fazer / Fazendo / Feito) em colunas Kanban
- Alterar status via botões ou drag-and-drop
- Filtrar tarefas por status, prioridade e data
- Excluir tarefas

### Feature 002 — Opções de Atualizar Tarefas
- Editar dados completos via modal (título, descrição, prioridade, data de vencimento)
- Alteração rápida de prioridade inline no card (select)
- Validação de título obrigatório no cliente e servidor
- Atualização otimista da interface sem reload

## Stack

- **Framework**: Next.js 16 (App Router)
- **Linguagem**: TypeScript
- **Banco de Dados**: SQLite (better-sqlite3)
- **Estilização**: CSS custom properties (suporte a dark mode)

## Como usar

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:3000`.

## Estrutura do Projeto

```
src/
├── app/
│   ├── api/tasks/route.ts    # API REST (GET, POST, PATCH, DELETE)
│   └── globals.css           # Estilos globais
├── components/
│   ├── TaskBoard.tsx         # Container principal com estado e handlers
│   ├── TaskCard.tsx          # Card de tarefa com botões e select de prioridade
│   ├── TaskColumn.tsx        # Coluna Kanban
│   ├── TaskEditModal.tsx     # Modal de edição de tarefa
│   ├── TaskFilters.tsx       # Filtros por status, prioridade e data
│   └── TaskForm.tsx          # Formulário de criação de tarefa
├── lib/
│   └── db.ts                # Conexão SQLite
└── types/
    └── index.ts             # Tipos Task, UpdateTaskPayload
```
