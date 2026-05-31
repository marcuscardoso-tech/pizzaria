# Pizza na Pedra - Sistema Web

Protótipo funcional de um sistema para pizzaria, feito em HTML, CSS e JavaScript puro.

## Funcionalidades

- Cadastro/login simulado de cliente
- Cardápio com filtros por categoria
- Carrinho com controle de quantidade
- Checkout com dados de entrega e pagamento
- Acompanhamento do status do pedido
- Painel administrativo com fluxo por status
- Persistência local usando `localStorage`

## Como abrir sem backend

Abra o arquivo `index.html` no navegador.

## Como rodar com backend

Use o Node.js para iniciar o servidor:

```bash
node server.js
```

Depois acesse:

```text
http://localhost:4173
```

O backend expõe uma API REST simples:

- `GET /api/menu`
- `GET /api/orders`
- `POST /api/customers`
- `POST /api/orders`
- `PATCH /api/orders/:id/status`

Os dados ficam em `data/db.json`.

## Próximos passos sugeridos

- Criar backend com autenticação real
- Salvar pedidos em banco de dados
- Separar perfis de cliente, atendente e administrador
- Integrar pagamento Pix/cartão
- Adicionar controle de estoque e relatórios
