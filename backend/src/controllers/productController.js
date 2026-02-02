import mercadopago from "mercadopago";

mercadopago.configure({
  access_token: process.env.MERCADOPAGO_ACCESS_TOKEN
});

export async function criarPagamento(req, res) {
  try {
    const { itens } = req.body;

    const preference = {
      items: itens.map(item => ({
        title: item.nome,
        quantity: item.quantidade,
        unit_price: item.preco
      })),
      back_urls: {
        success: "http://localhost:3333/pagamento/sucesso",
        failure: "http://localhost:3333/pagamento/erro",
        pending: "http://localhost:3333/pagamento/pendente"
      },
      auto_return: "approved"
    };

    const response = await mercadopago.preferences.create(preference);

    res.json({
      id: response.body.id,
      init_point: response.body.init_point
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: "Erro ao criar pagamento" });
  }
}
