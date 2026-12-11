import { Link } from 'react-router-dom';
import Rotas from './routes/Rotas';

function App() {
  return (
    <>
      <header>
        <h1>Trabalho</h1>
        <nav>
          <Link to="/">Início</Link>
          <Link to="/cadastro">Cadastro</Link>
          <Link to="/sobre">Sobre</Link>
        </nav>
      </header>
      <main>
        <Rotas />
      </main>
    </>
  );
}

export default App;
