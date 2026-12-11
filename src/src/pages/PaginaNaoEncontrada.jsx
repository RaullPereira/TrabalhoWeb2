import { Link } from 'react-router-dom';

function PaginaNaoEncontrada() {
  return (
    <div>
      <h2>Página não encontrada</h2>
      <p>O endereço informado não existe.</p>
      <Link to="/">Voltar ao início</Link>
    </div>
  );
}

export default PaginaNaoEncontrada;
