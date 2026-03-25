# API Product Manager

API REST em **Node.js + Express** com autenticação JWT, estrutura modular e fluxo de CRUD de produtos.

## Recursos
- autenticação com JWT
- cadastro e login de usuário
- CRUD completo de produtos
- rotas protegidas
- validação básica de payload
- seed inicial para dados de teste
- arquitetura organizada por camadas

## Stack
- Node.js
- Express
- JWT
- bcryptjs
- UUID

## Estrutura
- `src/server.js`: bootstrap da aplicação
- `src/app.js`: configuração do Express
- `src/routes`: definição das rotas
- `src/controllers`: regras das rotas
- `src/services`: regras de negócio
- `src/middlewares`: autenticação e tratamento de erros
- `src/data`: persistência simples em JSON para demo
- `src/scripts/seed.js`: popular dados de exemplo

## Como rodar

```bash
npm install
cp .env.example .env
npm run seed
npm run dev
```

## Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Produtos
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`

## Exemplo de payload de produto

```json
{
  "name": "Teclado Mecânico",
  "description": "Teclado com switches táteis",
  "price": 299.9,
  "stock": 15,
  "category": "Periféricos"
}
```

## Diferenciais para portfólio
- autenticação real com JWT
- separação entre controller/service
- pronto para migração para banco real
- boa base para integrar com app mobile
