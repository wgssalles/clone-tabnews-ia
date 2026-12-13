# AGENTS.md

Memória do projeto para sessões de agentes de IA.

## Sobre o projeto

**clone-tabnews-ia**: construção de um clone do site [TabNews](https://www.tabnews.com.br) usando agentes de IA.

## Stack

- **Next.js** com App Router (rotas e layouts em `app/`)
- **React**
- JavaScript (arquivos `.js`, sem TypeScript)

## Comandos

```bash
npm install     # instalar dependências
npm run dev     # servidor de desenvolvimento
npm run build   # build de produção
npm run start   # servir o build de produção
npm run lint    # analisar o código com ESLint
npm run format  # formatar os arquivos com Prettier
npm run format:check  # verificar se os arquivos estão formatados
npm test               # rodar os testes E2E (exige o banco rodando)
npm run services:up    # subir o Postgres local (Docker, credenciais em .env.development)
npm run services:stop  # parar o container do Postgres
npm run services:down  # remover o container do Postgres
```

## Convenções

- Idioma do projeto (conteúdo, mensagens de commit, comunicação): **português do Brasil**.
- Mensagens de commit descritivas no imperativo, em português (ex.: "Cria página inicial com lista de nomes em Next.js").
- Branch principal: `main`.

## Testes

- **Toda rota precisa de um teste E2E** em `tests/`, que acessa o servidor e o banco de dados de verdade: nada de mocks para o servidor, o banco ou o `fetch`.
- O `globalSetup` (`tests/setup-servidor.js`) aguarda o Postgres, faz o build e sobe o Next.js; os testes só fazem requisições HTTP para `inject("urlBase")`.
- Antes de `npm test`, suba o banco com `npm run services:up`.
- Testes de rotas da API ficam em `tests/api/...`, espelhando o caminho da rota (ex.: `tests/api/v1/status/get.test.js`).
