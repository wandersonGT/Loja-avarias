const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json([
    {
      id: 1,
      nome: "TV Samsung 50\"",
      avaria: "Risco na lateral",
      precoOriginal: 2800,
      precoAvaria: 1900
    },
    {
      id: 2,
      nome: "Geladeira Electrolux",
      avaria: "Amassado na porta",
      precoOriginal: 4200,
      precoAvaria: 2990
    },
    {
      id: 3,
      nome: "Notebook Dell i5",
      avaria: "Marca na tampa",
      precoOriginal: 3500,
      precoAvaria: 2450
    }
  ]);
});

module.exports = router;
