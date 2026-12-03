# Microsistec — O Gigante Acordou 2027

Landing page responsiva em React e Tailwind CSS, pronta para GitHub e Vercel. O formulário cria uma tarefa na lista configurada do ClickUp por uma função server-side em `/api/leads`.

## Requisitos

- Node.js 20.19+ ou 22.12+
- Uma lista do ClickUp no funil onde os leads devem entrar
- Um token de API do ClickUp novo, armazenado como variável de ambiente

## Rodar localmente

1. Instale as dependências: `npm install`
2. Copie `.env.example` para `.env` e preencha `CLICKUP_API_TOKEN` e `CLICKUP_LIST_ID`.
3. Rode `npm run dev`.

As funções em `api/` são executadas pelo Vercel. Para testar a integração localmente, instale a CLI Vercel e use `vercel dev`.

## Publicar na Vercel

1. Envie o repositório ao GitHub e importe-o na Vercel.
2. Mantenha o preset de build como **Vite** (build: `npm run build`, diretório: `dist`).
3. Em **Settings → Environment Variables**, adicione `CLICKUP_API_TOKEN` e `CLICKUP_LIST_ID` para os ambientes desejados.
4. Faça um novo deploy após configurar as variáveis.

O `api/leads.js` é reconhecido pela Vercel como função Node.js. Não crie variáveis `VITE_*` para credenciais: tudo com prefixo `VITE_` pode ser incluído no código público do navegador.

## ClickUp

Crie ou selecione a lista do funil e copie o ID da lista para `CLICKUP_LIST_ID`. Ao enviar o formulário, o endpoint cria uma tarefa na lista, com os dados de contato, plano simulado, quantidade de usuários e escolha de IA na descrição.

O token mencionado na conversa anterior foi exposto como variável de frontend. Revogue esse token no ClickUp e gere outro antes de publicar. Nunca coloque tokens reais no repositório, no `.env.example` ou em variáveis com prefixo `VITE_`.

## Estrutura

- `src/main.jsx`: landing page, simulador e formulário
- `src/styles.css`: estilos responsivos com Tailwind CSS
- `api/leads.js`: função server-side de integração com ClickUp
- `.env.example`: nomes das variáveis necessárias, sem segredos
