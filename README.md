# Catalogo de Produtos Fullstack (Node.js + React)

Aplicacao fullstack em JavaScript puro (sem TypeScript) com:

- API REST de produtos mockados (somente leitura) em Node.js + Express.
- Frontend em React + Vite para visualizacao e filtros de produtos.

## Objetivo

Fornecer uma base simples para desenvolver e evoluir um sistema de catalogo de produtos com dados mockados, separando claramente backend e frontend.

## Tecnologias

- Node.js
- Express
- CORS
- React
- Vite

## Escopo Atual

- API apenas de leitura.
- Endpoint principal: `GET /api/produtos`.
- Filtros opcionais por categoria e busca textual.
- Dados carregados de arquivo JSON mockado.

## Estrutura do Projeto

```text
app/
	backend/
		src/
			data/mockProdutos.json
			routes/produtos.js
			server.js
	frontend/
		src/
			App.jsx
			App.css
			main.jsx
		index.html
		vite.config.js
package.json
```

## Pre-requisitos

- Node.js 20+
- npm 10+

## Instalacao

Na raiz do projeto:

```bash
npm run setup
```

Esse comando instala dependencias de:

- `app/backend`
- `app/frontend`
- raiz (para orquestracao com `concurrently`)

## Execucao da Aplicacao

### Rodar backend e frontend juntos

```bash
npm run dev
```

Servicos:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:3001`

### Rodar apenas backend

```bash
npm run dev:backend
```

### Rodar apenas frontend

```bash
npm run dev:frontend
```

### Build do frontend

```bash
npm run build
```

## Documentacao da API

### Health check

- `GET /api/health`
- Resposta: `200 OK`

Exemplo:

```json
{
	"status": "ok"
}
```

### Listar produtos

- `GET /api/produtos`
- Query params opcionais:
- `categoria`: filtra por categoria exata (case-insensitive)
- `q`: busca em `nome` e `descricao` (case-insensitive)

Exemplos:

```bash
curl "http://localhost:3001/api/produtos"
curl "http://localhost:3001/api/produtos?categoria=vestuario"
curl "http://localhost:3001/api/produtos?q=tenis"
```

Resposta de sucesso (`200 OK`):

```json
{
	"total": 2,
	"items": [
		{
			"id": 1,
			"nome": "Camiseta Performance",
			"categoria": "vestuario",
			"preco": 89.9,
			"estoque": 42,
			"descricao": "Camiseta esportiva de secagem rapida para treino diario."
		}
	]
}
```

## Variaveis de Ambiente

Backend (`app/backend/.env.example`):

```env
PORT=3001
```

## Roadmap

- Adicionar CRUD completo de produtos.
- Adicionar testes de API e frontend.
- Adicionar autenticacao e autorizacao.
