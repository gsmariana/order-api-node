// Carrega as variáveis do arquivo .env
require("dotenv").config();

// Importa as bibliotecas necessárias
const express = require("express");
const cors = require("cors");

// Importa a função que conecta ao MongoDB
const connectDB = require("./config/database");

// Importa as rotas de pedidos
const orderRoutes = require("./routes/orderRoutes");

// Importa bibliotecas 
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger/swagger");
const jwt = require("jsonwebtoken");

const app = express();

connectDB();

// Permite requisições de outras origens (CORS)
app.use(cors());

// Permite que a API receba JSON no body das requisições
app.use(express.json());

// Rota da documentação Swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Usa as rotas definidas no arquivo orderRoutes
app.use(orderRoutes);

// Rota de login para gerar um token JWT
app.post("/login", (req, res) => {

 // Usuário fictício apenas para gerar o token
 const user = {
  id: 1,
  name: "admin"
 };

 // Gera o token usando a chave secreta do .env
 const token = jwt.sign(user, process.env.JWT_SECRET);

 // Retorna o token para o cliente
 res.json({ token });

});

// Inicia o servidor na porta definida no .env
app.listen(process.env.PORT, () => {

 console.log("Servidor rodando na porta " + process.env.PORT);

});