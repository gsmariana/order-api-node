const Order = require("../models/order");

// ----------------------
// Criar um novo pedido
// ----------------------
exports.createOrder = async (req, res) => {

 try {

  // Recebe os dados enviados no body da requisição
  const { numeroPedido, valorTotal, dataCriacao, items } = req.body;

  // Faz o mapeamento dos campos conforme solicitado no desafio
  const mappedOrder = {

   // Remove o "-01" do número do pedido
   orderId: numeroPedido.split("-")[0],
   value: valorTotal,
   creationDate: new Date(dataCriacao),

   // Converte os itens para o formato esperado
   items: items.map(item => ({
    productId: Number(item.idItem),
    quantity: item.quantidadeItem,
    price: item.valorItem
   }))
  };

  // Cria um novo pedido no MongoDB
  const order = new Order(mappedOrder);

  await order.save();

  // Retorna o pedido criado
  res.status(201).json(order);

 } catch (error) {

  // Caso ocorra erro
  res.status(500).json({
   message: "Erro ao criar pedido"
  });

 }

};

// ----------------------
// Buscar pedido por ID
// ----------------------
exports.getOrder = async (req, res) => {

 const order = await Order.findOne({
  orderId: req.params.orderId
 });

 if (!order) {

  return res.status(404).json({
   message: "Pedido não encontrado"
  });

 }

 res.json(order);

};

// ----------------------
// Listar todos os pedidos
// ----------------------
exports.listOrders = async (req, res) => {

 const orders = await Order.find();

 res.json(orders);

};

// ----------------------
// Atualizar pedido
// ----------------------
exports.updateOrder = async (req, res) => {

 const order = await Order.findOneAndUpdate(

  { orderId: req.params.orderId },
  req.body,
  { new: true }

 );

 if (!order) {

  return res.status(404).json({
   message: "Pedido não encontrado"
  });

 }

 res.json(order);

};

// ----------------------
// Deletar pedido
// ----------------------
exports.deleteOrder = async (req, res) => {

 const order = await Order.findOneAndDelete({
  orderId: req.params.orderId
 });

 if (!order) {

  return res.status(404).json({
   message: "Pedido não encontrado"
  });

 }

 res.json({
  message: "Pedido deletado"
 });

};