const API = 'http://localhost:3000/cadastros';

// Se a API responder com erro (404, 500...), transforma em exceção
// para que o .catch() da página mostre a mensagem.
function verificar(resposta, mensagem) {
  if (!resposta.ok) {
    throw new Error(mensagem);
  }
  return resposta;
}

function listar() {
  return fetch(API)
    .then((resposta) => verificar(resposta, 'A API não conseguiu carregar os cadastros.'))
    .then((resposta) => resposta.json());
}

function criar(item) {
  return fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  })
    .then((resposta) => verificar(resposta, 'A API não conseguiu salvar o cadastro.'))
    .then((resposta) => resposta.json());
}

function atualizar(item) {
  return fetch(API + '/' + item.id, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  })
    .then((resposta) => verificar(resposta, 'A API não conseguiu alterar o cadastro.'))
    .then((resposta) => resposta.json());
}

function excluir(id) {
  return fetch(API + '/' + id, { method: 'DELETE' }).then((resposta) =>
    verificar(resposta, 'A API não conseguiu excluir o cadastro.')
  );
}

const cadastrosService = {
  listar: listar,
  criar: criar,
  atualizar: atualizar,
  excluir: excluir,
};

export default cadastrosService;
