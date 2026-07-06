# Research: Gerenciador de Tarefas Diárias

- **Decision**: Next.js App Router com API Routes.
- **Rationale**: Fornece um ambiente completo (frontend e backend serverless) e suporta TypeScript de forma nativa, unificando o stack.
- **Alternatives considered**: Aplicação puramente React (Vite) + Backend separado (Express). Rejeitado para manter simplicidade e facilitar desenvolvimento e deploy locais (tudo num só lugar).

- **Decision**: Banco de Dados: `better-sqlite3`.
- **Rationale**: Simples, rápido, com queries síncronas que se dão muito bem no ambiente Node.js. Excelente para a persistência local que o usuário solicitou.
- **Alternatives considered**: LocalStorage no frontend. Rejeitado pois um servidor SQLite provê maior robustez (e filtragem eficiente na base).

- **Decision**: Vanilla CSS / CSS Modules.
- **Rationale**: A demanda pede "mínimo de bibliotecas". Usar o sistema nativo de estilização do framework mantém as dependências externas em quase zero.
