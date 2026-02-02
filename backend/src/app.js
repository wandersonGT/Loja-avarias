require("dotenv").config(); // 👈 SEMPRE PRIMEIRA LINHA

const express = require("express");
const cors = require("cors");

const productRoutes = require("./routes/productRoutes");
const pagamentoRoutes = require("./routes/pagamento.router");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/products", productRoutes);
app.use("/api/pagamento", pagamentoRoutes);

app.get("/", (req, res) => {
  res.send("🔥 API Loja Avarias rodando");
});

module.exports = app;
