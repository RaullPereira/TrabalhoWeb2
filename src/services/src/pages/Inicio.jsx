import { Link } from 'react-router-dom';

function Inicio() {
  return (
    <div>
      <h2>Início</h2>
      <p>Este é um trabalho de cadastro de filmes e séries.</p>
      <p>Na página Cadastro, você pode adicionar títulos à lista.</p>
      <Link to="/cadastro">Ir para Cadastro</Link>
    </div>
  );
}

export default Inicio;
