import { Routes, Route } from 'react-router-dom';
import cadastrosService from '../services/cadastrosService';
import Inicio from '../pages/Inicio';
import Cadastro from '../pages/Cadastro';
import Sobre from '../pages/Sobre';
import PaginaNaoEncontrada from '../pages/PaginaNaoEncontrada';

function Rotas() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/cadastro" element={<Cadastro servico={cadastrosService} />} />
      <Route path="/sobre" element={<Sobre />} />
      <Route path="*" element={<PaginaNaoEncontrada />} />
    </Routes>
  );
}

export default Rotas;
