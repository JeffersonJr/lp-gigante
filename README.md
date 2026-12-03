# Microsistec — O Gigante Acordou 2027

Landing page responsiva em React e Tailwind CSS, pronta para GitHub e Vercel. O formulário cria uma tarefa na lista configurada do ClickUp por uma função server-side em `/api/leads`.

As decisões têm subpáginas compartilháveis: aceite em `/obrigado` e motivo para continuar no plano atual em `/motivo`. Os CTAs ficam logo abaixo da calculadora. O simulador acompanha os planos públicos Start, Pro e Max: 2, 5 e 10 usuários incluídos; usuários adicionais usam o valor publicado no site Microsistec.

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

O `api/leads.js` é reconhecido pela Vercel como função Node.js. As variáveis antigas `VITE_CLICKUP_*` não configuram essa função: use exatamente `CLICKUP_API_TOKEN` e `CLICKUP_LIST_ID` nas variáveis de ambiente da Vercel e publique um novo deploy. A resposta 503 do endpoint indica que uma ou ambas estão ausentes.

O `vercel.json` encaminha `/obrigado` e `/motivo` ao `index.html` para que as rotas funcionem também quando abertas diretamente ou atualizadas. A Vercel documenta esse padrão de rewrite para SPAs em [Vite](https://vercel.com/docs/frameworks/frontend/vite).

Se a lista tiver campos personalizados, configure também `CLICKUP_CUSTOM_FIELD_IDS` como um objeto JSON com IDs de campo por chave, por exemplo `{"name":"ID","email":"ID","phone":"ID","company":"ID","lead_type":"ID","current_plan":"ID","plan":"ID","users":"ID","albert":"ID","reason":"ID","observations":"ID"}`. Use IDs reais e tipos compatíveis com os valores. Sem esse mapa, todos os campos e observações continuam sendo registrados com rótulos na descrição da tarefa. A API do ClickUp aceita campos personalizados ao criar a tarefa; os IDs e a aplicabilidade dependem dos campos existentes nessa lista ([documentação oficial](https://developer.clickup.com/reference/createtask)).

## ClickUp

Crie ou selecione a lista do funil e copie o ID da lista para `CLICKUP_LIST_ID`. Os dois caminhos — aceitar o upgrade ou continuar no plano atual — criam uma tarefa na lista com nome, contato, imobiliária, plano atual e recomendado, usuários, Albert IA, motivo e observações. O título diferencia a decisão e o corpo traz todos os dados; IDs de campos personalizados são opcionais.

Cada nova tarefa também recebe uma tag de decisão: `Aceitou` em verde para quem aceita conversar sobre o upgrade e `Declinou` em vermelho para quem prefere continuar no plano atual. A função cria ou atualiza essas tags no Space da lista antes de criar a tarefa.

O token mencionado na conversa anterior foi exposto como variável de frontend. Revogue esse token no ClickUp e gere outro antes de publicar. Nunca coloque tokens reais no repositório, no `.env.example` ou em variáveis com prefixo `VITE_`.

## Estrutura

- `index.html`: página original da campanha, com formulários e rotas
- `api/leads.js`: função server-side de integração com ClickUp
- `.env.example`: nomes das variáveis necessárias, sem segredos

## Estrutura React + Tailwind

A landing page roda no Vite com React e Tailwind CSS v4. O conteúdo, a calculadora, as rotas de decisão, o mockup animado e os formulários foram preservados na aplicação.

- `src/main.jsx`: entrada da aplicação.
- `src/App.jsx`: aplicação React preservada da landing aprovada.
- `src/styles.css`: estilos Tailwind e identidade visual da campanha.
- `src/lead-integration.js`: envio dos formulários para `/api/leads` e máscara de telefone.

Para trabalhar localmente, use `npm run dev`. A Vercel instala as dependências e publica o resultado de `npm run build`.
