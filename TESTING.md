# Guia de Testes da API

Este documento explica como testar a API usando o Postman.

---

# 1 Gerar Token

Requisição:

POST

```
http://localhost:3000/login
```

Resposta esperada:

```
{
 "token": "SEU_TOKEN"
}
```

Copie o token.

---

# 2 Criar Pedido

POST

```
http://localhost:3000/order
```

Header:

```
Authorization: SEU_TOKEN
```

Body:

```json
{
 "numeroPedido": "v10089015vdb-01",
 "valorTotal": 10000,
 "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
 "items": [
  {
   "idItem": "2434",
   "quantidadeItem": 1,
   "valorItem": 1000
  }
 ]
}
```

---

# 3 Buscar Pedido

```
GET http://localhost:3000/order/v10089015vdb
```

---

# 4 Listar Pedidos

```
GET http://localhost:3000/order/list
```

---

# 5 Atualizar Pedido

```
PUT http://localhost:3000/order/v10089015vdb
```

---

# 6 Deletar Pedido

```
DELETE http://localhost:3000/order/v10089015vdb
```