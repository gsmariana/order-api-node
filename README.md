# Order API

API REST para o gerenciamento de pedidos desenvolvida em **Node.js**, utilizando **Express**, **MongoDB** e **JWT**.

## Tecnologias utilizadas

- Node.js
- Express
- MongoDB
- Mongoose
- JWT Authentication
- Swagger (documentação da API)

---

# Instalação do projeto

Clone o repositório:

```bash
git clone https://github.com/SEU-USUARIO/order-api-node.git
```

Entre na pasta:

```bash
cd order-api-node
```

Instale as dependências:

```bash
npm install
```

---

# Configuração

Crie um arquivo `.env` na raiz do projeto:

```
PORT=3000
MONGO_URI=mongodb://localhost:27017/orderdb
JWT_SECRET=segredo123
```

---

# Rodar a aplicação

Execute:

```bash
npx nodemon server.js
```

ou

```bash
node server.js
```

Servidor rodará em:

```
http://localhost:3000
```

---

# Autenticação

Para acessar os endpoints é necessário gerar um token JWT.

Endpoint:

```
POST /login
```

Resposta:

```
{
 "token": "SEU_TOKEN"
}
```

---

# Endpoints da API

## Criar pedido

```
POST /order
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

## Buscar pedido

```
GET /order/{orderId}
```

---

## Listar pedidos

```
GET /order/list
```

---

## Atualizar pedido

```
PUT /order/{orderId}
```

---

## Deletar pedido

```
DELETE /order/{orderId}
```

---

# Documentação Swagger

A documentação pode ser acessada em:

```
http://localhost:3000/api-docs
```

---

# Autor

Projeto desenvolvido por **Mariana Gonçalves**.
