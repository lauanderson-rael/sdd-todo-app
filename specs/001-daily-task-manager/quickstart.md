# Quickstart Guide: Gerenciador de Tarefas Diárias

Este guia descreve como iniciar a aplicação e validar o sistema.

## Prerequisites
- Node.js (v18.17 ou superior)
- npm ou pnpm

## Setup

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Inicialize o banco de dados (o aplicativo cuidará de criar as tabelas caso não existam no primeiro boot ou via um script simples).

## Run

1. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

2. Abra o navegador em `http://localhost:3000`.

## Validation Scenarios

1. **Criar Tarefa**: Clique no botão para criar tarefa. Insira o título, data e prioridade, e confirme. Verifique se a tarefa foi incluída na coluna "A Fazer".
2. **Mover Status**: Teste a mudança de status da tarefa criada clicando no botão para transferi-la para "Fazendo" (ou arrastando-a).
3. **Filtros**: Utilize a barra superior de filtros para filtrar tarefas pela prioridade selecionada ou status. Verifique se as outras tarefas (se houver) somem.
4. **Persistência**: Reinicie a aplicação (`npm run dev`) e recarregue a página, conferindo se os dados e o status continuam salvos.
