# Quickstart Guide: Opções de Atualizar Tarefas

Este guia descreve como validar a feature de edição de tarefas após a implementação.

## Prerequisites

- Node.js (v18.17 ou superior)
- Aplicação da feature 001 já implementada e funcional
- Banco de dados `tasks.db` existente na raiz do projeto (ou será criado automaticamente)

## Setup

1. Instale as dependências (se necessário):
   ```bash
   npm install
   ```

2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

3. Abra o navegador em `http://localhost:3000`.

## Validation Scenarios

### Cenário 1 — Editar dados completos de uma tarefa

1. Com pelo menos uma tarefa visível no board, clique no botão **"Editar"** (ícone de lápis ou botão) no card.
2. Verifique que o formulário de edição abre com os valores atuais pré-preenchidos.
3. Altere o título para um novo valor (ex.: "Tarefa Editada").
4. Altere a prioridade para um valor diferente.
5. Altere ou remova a data de vencimento.
6. Clique em **"Salvar"**.
7. **Resultado esperado**: O card exibe o novo título, prioridade e data imediatamente, sem reload da página.

### Cenário 2 — Validação de título vazio

1. Abra o formulário de edição de uma tarefa.
2. Apague o conteúdo do campo "Título".
3. Tente salvar clicando em **"Salvar"**.
4. **Resultado esperado**: Uma mensagem de erro é exibida ("Título é obrigatório") e o formulário não é fechado. Nenhuma alteração é salva no banco.

### Cenário 3 — Cancelar edição

1. Abra o formulário de edição de uma tarefa.
2. Altere o título para um valor diferente.
3. Clique em **"Cancelar"** (ou feche o modal).
4. **Resultado esperado**: O card continua exibindo o título original. Nenhuma alteração foi salva.

### Cenário 4 — Alterar prioridade inline no card

1. Localize o seletor de prioridade diretamente no card de uma tarefa (sem abrir o modal de edição).
2. Selecione uma prioridade diferente (ex.: de "LOW" para "HIGH").
3. **Resultado esperado**: O badge de prioridade no card muda imediatamente. Se houver um filtro de prioridade ativo, a lista se atualiza automaticamente.

### Cenário 5 — Consistência com filtros

1. Aplique o filtro de prioridade **"Alta"** no painel de filtros.
2. Localize um card com prioridade **"Baixa"** (se visível, remova o filtro antes e depois reaplique).
3. Altere a prioridade de uma tarefa de **"Baixa"** para **"Alta"** via inline.
4. **Resultado esperado**: A tarefa passa a aparecer na lista filtrada por **"Alta"** imediatamente.

### Cenário 6 — Persistência após reload

1. Edite e salve uma tarefa (título + prioridade + data).
2. Recarregue a página (`F5` ou `Ctrl+R`).
3. **Resultado esperado**: A tarefa exibe os dados editados, confirmando persistência no banco de dados.
