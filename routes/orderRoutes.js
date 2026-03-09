// Importa express
const express = require("express");

// Cria um router
const router = express.Router();

// Importa o controller de pedidos
const orderController = require("../controllers/orderController");

// Importa middleware de autenticação
const auth = require("../middleware/auth");

// Rotas para criar, listar, buscar, atualizar e deletar pedidos
router.post("/order", auth, orderController.createOrder);
router.get("/order/list", auth, orderController.listOrders);
router.get("/order/:orderId", auth, orderController.getOrder);
router.put("/order/:orderId", auth, orderController.updateOrder);
router.delete("/order/:orderId", auth, orderController.deleteOrder);

// Exporta as rotas
module.exports = router;