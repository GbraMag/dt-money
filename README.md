# DT Money

Projeto desenvolvido para a disciplina de Sistemas Móveis.

O DT Money é um aplicativo de controle financeiro que permite autenticação de usuários, cadastro, listagem, edição, exclusão e filtragem de transações.

## Tecnologias utilizadas

- React Native
- Expo
- TypeScript
- NativeWind
- React Navigation
- React Hook Form
- Yup
- Axios
- Node.js
- Fastify
- SQLite
- TypeORM

## Funcionalidades

- Login e cadastro de usuário
- Persistência de sessão
- Cadastro de novas transações
- Seleção de categoria
- Listagem de transações
- Cards de resumo financeiro
- Edição de transações
- Exclusão de transações
- Scroll infinito
- Refresh da lista
- Mensagem para lista vazia
- Busca de transações com debounce

## Estrutura do projeto

- `dt-money-app`: aplicação mobile/web em React Native com Expo
- `dt-money-backend`: API utilizada pelo aplicativo

## Como executar o backend

Entre na pasta do backend:

```bash
cd dt-money-backend
```

Instale as dependências:

```bash
npm install
```

Crie um arquivo `.env` na raiz do backend com a variável:

```env
APP_SECRET_KEY=dtmoneysecret
```

Execute o backend:

```bash
npm run dev
```

A API será executada na porta `3001`.

## Como executar o app

Entre na pasta do app:

```bash
cd dt-money-app
```

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npx expo start
```

Para abrir no navegador:

```bash
npx expo start --web
```

## Observações

O arquivo `.env` do backend não foi enviado ao GitHub por segurança.

Para executar o backend, crie o arquivo `.env` manualmente com a variável indicada acima.

Durante o desenvolvimento, o projeto foi testado principalmente na versão web do Expo.