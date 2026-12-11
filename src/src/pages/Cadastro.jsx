import { useEffect, useState } from 'react';

function Cadastro({ servico }) {
  const [titulo, setTitulo] = useState('');
  const [ano, setAno] = useState('');
  const [tipo, setTipo] = useState('');
  const [assistido, setAssistido] = useState(false);
  const [erro, setErro] = useState('');
  const [lista, setLista] = useState([]);
  const [erroLista, setErroLista] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erroAcao, setErroAcao] = useState('');

  useEffect(() => {
    let ativo = true;

    servico
      .listar()
      .then((cadastros) => {
        if (!Array.isArray(cadastros)) {
          throw new Error('A API retornou uma lista inválida.');
        }
        if (ativo) {
          setLista(cadastros);
        }
      })
      .catch((error) => {
        if (ativo) {
          setErroLista(
            error instanceof TypeError ? 'JSON server desligado.' : error.message
          );
        }
      })
      .finally(() => {
        if (ativo) {
          setCarregando(false);
        }
      });

    return () => {
      ativo = false;
    };
  }, [servico]);

  async function salvar(evento) {
    evento.preventDefault();

    if (!titulo.trim() || !ano || !tipo) {
      setErro('Preencha os campos obrigatórios.');
      return;
    }

    if (Number(ano) <= 0) {
      setErro('O ano deve ser maior que zero.');
      return;
    }

    const novoItem = {
      titulo: titulo.trim(),
      ano: Number(ano),
      tipo: tipo,
      assistido: assistido,
    };

    setSalvando(true);
    setErro('');

    try {
      const cadastroSalvo = await servico.criar(novoItem);
      setLista((cadastros) => [...cadastros, cadastroSalvo]);
      setErroLista('');
      setTitulo('');
      setAno('');
      setTipo('');
      setAssistido(false);
    } catch (error) {
      setErro(
        error instanceof TypeError
          ? 'Não foi possível conectar à API. Verifique se o json-server está rodando.'
          : error.message
      );
    } finally {
      setSalvando(false);
    }
  }

  function excluir(id) {
    servico
      .excluir(id)
      .then(() => {
        setLista((cadastros) => cadastros.filter((item) => item.id !== id));
        setErroAcao('');
      })
      .catch((error) =>
        setErroAcao(
          error instanceof TypeError
            ? 'A API não respondeu. O json-server está ligado?'
            : error.message
        )
      );
  }

  function marcar(cadastro) {
    const alterado = { ...cadastro, assistido: !cadastro.assistido };

    servico
      .atualizar(alterado)
      .then((salvo) => {
        setLista((cadastros) =>
          cadastros.map((item) => (item.id === salvo.id ? salvo : item))
        );
        setErroAcao('');
      })
      .catch((error) =>
        setErroAcao(
          error instanceof TypeError
            ? 'A API não respondeu. O json-server está ligado?'
            : error.message
        )
      );
  }

  return (
    <div>
      <h2>Cadastro</h2>
      <form onSubmit={salvar} noValidate>
        <label htmlFor="titulo">Título *</label>
        <input
          id="titulo"
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />

        <label htmlFor="ano">Ano *</label>
        <input
          id="ano"
          type="number"
          value={ano}
          onChange={(e) => setAno(e.target.value)}
        />

        <label htmlFor="tipo">Tipo *</label>
        <select id="tipo" value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option value="">Selecione</option>
          <option value="Filme">Filme</option>
          <option value="Série">Série</option>
        </select>

        <label className="checkbox">
          <input
            type="checkbox"
            checked={assistido}
            onChange={(e) => setAssistido(e.target.checked)}
          />
          Já assisti
        </label>

        {erro && <p className="erro" role="alert">{erro}</p>}
        <button type="submit" disabled={salvando}>
          {salvando ? 'Salvando...' : 'Salvar'}
        </button>
      </form>

      <h3>Lista de cadastros</h3>
      {erroAcao && <p className="erro" role="alert">{erroAcao}</p>}
      {erroLista ? (
        <p className="erro" role="alert">{erroLista}</p>
      ) : carregando ? (
        <p>Carregando cadastros...</p>
      ) : lista.length === 0 ? (
        <p>Nenhum cadastro ainda.</p>
      ) : (
        <ul>
          {lista.map((item) => (
            <li key={item.id}>
              {item.titulo} - {item.ano} - {item.tipo} -{' '}
              {item.assistido ? 'Assistido' : 'Não assistido'}{' '}
              <button type="button" onClick={() => marcar(item)}>
                {item.assistido ? 'Desmarcar' : 'Já assisti'}
              </button>{' '}
              <button type="button" onClick={() => excluir(item.id)}>
                Excluir
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Cadastro;
