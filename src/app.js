const express = require("express");
const productsRoutes = require("./routes/products.routes");
const usersRoutes = require("./routes/users.routes");

const app = express();

//Middleware para leer JSON
app.use(express.json());

//Rutas
app.use("/products", productsRoutes);
app.use("/users", usersRoutes);

module.exports = app;