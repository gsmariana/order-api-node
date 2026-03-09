const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {

 // Obtém o token enviado no header Authorization
 const token = req.headers.authorization;

 // Caso não tenha token
 if (!token) {

  return res.status(401).json({
   message: "Token não fornecido"
  });

 }

 try {

  // Verifica se o token é válido
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  req.user = decoded;

  next();

 } catch {

  res.status(401).json({
   message: "Token inválido"
  });

 }

};