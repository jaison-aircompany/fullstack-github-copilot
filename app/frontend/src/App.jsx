import { useEffect, useMemo, useState } from 'react';

function formatarPreco(valor) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valor);
}

function App() {
  const [produtos, setProdutos] = useState([]);
  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const categorias = useMemo(() => {
    const lista = new Set(produtos.map((produto) => produto.categoria));
    return Array.from(lista);
  }, [produtos]);

  async function carregarProdutos() {
    setCarregando(true);
    setErro('');

    try {
      const params = new URLSearchParams();
      if (busca.trim()) params.set('q', busca.trim());
      if (categoria) params.set('categoria', categoria);

      const query = params.toString();
      const endpoint = query ? `/api/produtos?${query}` : '/api/produtos';

      const response = await fetch(endpoint);
      if (!response.ok) {
        throw new Error('Falha ao carregar produtos da API.');
      }

      const data = await response.json();
      setProdutos(data.items || []);
    } catch (error) {
      setErro(error.message || 'Erro inesperado ao carregar produtos.');
      setProdutos([]);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarProdutos();
  }, []);

  function onSubmitFiltro(event) {
    event.preventDefault();
    carregarProdutos();
  }

  function limparFiltros() {
    setBusca('');
    setCategoria('');
    carregarProdutos();
  }

  return (
    <div className="app-shell">
      <header className="hero">
        <p className="hero-kicker">Node.js + React</p>
        <h1>Catalogo de Produtos Mockados</h1>
        <p>
          Frontend em React consumindo API REST em Express com dados de um
          arquivo JSON.
        </p>
      </header>

      <section className="panel filtros">
        <form onSubmit={onSubmitFiltro}>
          <div className="campo">
            <label htmlFor="busca">Buscar por nome/descricao</label>
            <input
              id="busca"
              value={busca}
              onChange={(event) => setBusca(event.target.value)}
              placeholder="Ex.: camiseta"
            />
          </div>

          <div className="campo">
            <label htmlFor="categoria">Categoria</label>
            <select
              id="categoria"
              value={categoria}
              onChange={(event) => setCategoria(event.target.value)}
            >
              <option value="">Todas</option>
              {categorias.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="acoes-filtro">
            <button type="submit">Aplicar filtros</button>
            <button type="button" className="secundario" onClick={limparFiltros}>
              Limpar
            </button>
          </div>
        </form>
      </section>

      <section className="panel lista-produtos">
        <div className="lista-cabecalho">
          <h2>Produtos</h2>
          <button className="secundario" onClick={carregarProdutos}>
            Recarregar
          </button>
        </div>

        {carregando && <p>Carregando produtos...</p>}
        {!carregando && erro && <p className="erro">{erro}</p>}

        {!carregando && !erro && produtos.length === 0 && (
          <p>Nenhum produto encontrado para os filtros selecionados.</p>
        )}

        <div className="grid-produtos">
          {produtos.map((produto) => (
            <article key={produto.id} className="card-produto">
              <p className="categoria">{produto.categoria}</p>
              <h3>{produto.nome}</h3>
              <p>{produto.descricao}</p>
              <div className="meta">
                <span>{formatarPreco(produto.preco)}</span>
                <small>Estoque: {produto.estoque}</small>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
