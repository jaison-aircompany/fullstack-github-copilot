const express = require('express');
const cors = require('cors');
const produtosRouter = require('./routes/produtos');

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api/produtos', produtosRouter);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: 'Erro interno ao processar a requisicao.' });
});

app.listen(port, () => {
  console.log(`API de produtos rodando em http://localhost:${port}`);
});
