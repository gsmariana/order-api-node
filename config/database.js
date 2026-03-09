// Importa o mongoose para conectar ao MongoDB
const mongoose = require("mongoose");

const connectDB = async () => {

 try {

  // Conecta usando a URI definida no arquivo .env
  await mongoose.connect(process.env.MONGO_URI);

  console.log("MongoDB conectado");

 } catch (error) {

  // Caso ocorra erro na conexão
  console.error("Erro ao conectar no MongoDB", error);

  // Encerra a aplicação
  process.exit(1);

 }

};

// Exporta a função para ser usada no server.js
module.exports = connectDB;