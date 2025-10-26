# Learn Streams - Projeto de Estudo de Streams no Nuxt

Um pequeno e simples caso de estudo de streams no JS/TS. Usando Nuxt com função de servidor. 

## Setup

### 1. Instale as dependências:

```bash
npm install
```

### 2. Configure o arquivo de vídeo:

1. Abra o arquivo `server/utils.ts`
2. Modifique a constante `FILE_NAME` com o nome do seu arquivo:
   ```typescript
   export const FILE_NAME = "seu-arquivo.mp4";
   ```
3. Coloque o arquivo na pasta `server/assets/`

> **⚠️ Observação:** Por enquanto, apenas vídeos no formato **MP4** funcionarão no projeto.

### 3. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

O servidor estará disponível em `http://localhost:3000`

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
