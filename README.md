# Trabalho

Projeto de Programação Web II, Etapas 1 a 3.

Tema: cadastro de filmes e séries.

## Como executar

Instale as dependências uma vez:

```bash
npm install
```

Em terminais separados, na pasta do projeto, inicie a API e a aplicação:

```bash
npm run api
```

```bash
npm run dev
```

O `json-server` disponibiliza os cadastros em `http://localhost:3000/cadastros` e grava os novos itens em `db.json`. Mantenha os dois processos rodando enquanto usa a aplicação.

## O que foi feito

- Páginas Início, Cadastro e Sobre, além da página não encontrada.
- Cadastro com título, ano, tipo e checkbox de assistido.
- Validação dos campos obrigatórios e do ano (maior que zero).
- Cadastros carregados da API e lista atualizada após salvar.
- Etapa 3: botão **Excluir** em cada item (DELETE na API) e botão **Já assisti / Desmarcar** que troca o campo `assistido` enviando o item inteiro (PUT). Com o json-server desligado, as duas ações mostram mensagem de erro.

Os cadastros são persistidos no arquivo `db.json` pelo `json-server`, então continuam disponíveis ao trocar de página ou recarregar a aplicação.

Para mostrar a página não encontrada, abra `/pagina-que-nao-existe`.
