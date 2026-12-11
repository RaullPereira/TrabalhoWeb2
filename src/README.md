# Cadastro de Filmes e Séries

Projeto de Programação Web II (Etapas 1 a 4).

## O que o app faz

Aplicação React para cadastrar filmes e séries. Permite:

- Listar os títulos cadastrados, carregados da API (`json-server`).
- Cadastrar um novo título com nome, ano, tipo (Filme ou Série) e se já foi assistido, com validação dos campos obrigatórios e do ano (maior que zero).
- Marcar ou desmarcar um título como assistido (**Já assisti / Desmarcar**).
- Excluir um título da lista.
- Ser instalado como aplicativo (PWA) pela barra de endereço do navegador.

Toda a comunicação com a API fica no serviço `src/services/cadastrosService.js` (`listar`, `criar`, `atualizar` e `excluir`). O serviço é passado para a página de cadastro pela prop `servico` em `src/routes/Rotas.jsx`.

## Integrantes

- Nome do integrante 1
- Nome do integrante 2
- Nome do integrante 3

## Como rodar

Instale as dependências uma vez:

```bash
npm install
```

Em terminais separados, na pasta do projeto, inicie a API e a aplicação:

```bash
npx json-server db.json
```

```bash
npm run dev
```

A API fica em `http://localhost:3000/cadastros` e grava os dados em `db.json`. Mantenha os dois processos rodando enquanto usa a aplicação. (O atalho `npm run api` faz o mesmo que o primeiro comando.)

## Como instalar (PWA)

```bash
npm run build
npm run preview
```

Abra a URL mostrada no terminal (por padrão `http://localhost:4173`) e clique no ícone de instalar na barra de endereço do navegador. O `npm run build` gera o service worker em `dist/sw.js`.

Para o app listar os cadastros, a API (`npx json-server db.json`) também precisa estar rodando.

## Estrutura

```
src/
  App.jsx                    cabeçalho e menu
  main.jsx
  routes/Rotas.jsx           rotas e injeção do serviço
  services/cadastrosService.js
  pages/Inicio.jsx
  pages/Cadastro.jsx
  pages/Sobre.jsx
  pages/PaginaNaoEncontrada.jsx
public/icone.svg             ícone do app
```
