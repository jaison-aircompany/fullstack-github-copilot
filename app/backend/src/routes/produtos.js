const express = require('express');
const fs = require('node:fs/promises');
const path = require('node:path');

const router = express.Router();
const dataFilePath = path.resolve(__dirname, '../data/mockProdutos.json');

async function carregarProdutos() {
  const raw = await fs.readFile(dataFilePath, 'utf-8');
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : [];
}

router.get('/', async (req, res, next) => {
  try {
    const categoria = req.query.categoria;
    const busca = req.query.q;

    let produtos = await carregarProdutos();

    if (categoria) {
      produtos = produtos.filter((produto) =>
        produto.categoria.toLowerCase() === categoria.toLowerCase()
      );
    }

    if (busca) {
      const termo = busca.toLowerCase();
      produtos = produtos.filter((produto) => {
        return (
          produto.nome.toLowerCase().includes(termo) ||
          produto.descricao.toLowerCase().includes(termo)
        );
      });
    }

    res.status(200).json({
      total: produtos.length,
      items: produtos,
    });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const produtos = await carregarProdutos();
    const produto = produtos.find((p) => p.id === id);

    if (!produto) {
      return res.status(404).json({ message: 'Produto não encontrado.' });
    }

    res.status(200).json(produto);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
