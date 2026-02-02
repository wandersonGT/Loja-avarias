const { Payment } = require("mercadopago");
const client = require("../services/mercadoPago");

async function criarPagamento(req, res) {
  try {
    const payment = new Payment(client);

    const result = await payment.create({
      body: {
        transaction_amount: 100,
        description: "Produto teste",
        payment_method_id: "pix",
        payer: {
          email: "test@test.com"
        }
      }
    });

    res.json(result);
  } catch (error) {
    console.error("Erro Mercado Pago:", error);
    res.status(500).json({ erro: "Erro ao criar pagamento" });
  }
}

module.exports = { criarPagamento };
