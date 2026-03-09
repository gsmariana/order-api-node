const mongoose = require("mongoose");

const ItemSchema = new mongoose.Schema({

 productId: Number,
 quantity: Number,
 price: Number

});

// Schema principal do pedido
const OrderSchema = new mongoose.Schema({

 orderId: String,
 value: Number,
 creationDate: Date,
 items: [ItemSchema]

});

// Exporta o model para usar nos controllers
module.exports = mongoose.model("Order", OrderSchema);