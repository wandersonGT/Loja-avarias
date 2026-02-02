// ===============================
// DADOS DO CARRINHO (SIMULADO)
// Depois vem do localStorage
// ===============================
const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

const frete = 13.50;

// ===============================
// TOTAL
// ===============================
function calcularTotal() {
  let totalProdutos = carrinho.reduce((acc, item) => {
    return acc + item.precoAvaria;
  }, 0);

  const totalFinal = totalProdutos + frete;

  document.getElementById("total").textContent =
    totalFinal.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });

  return totalFinal;
}

// ===============================
// FINALIZAR PAGAMENTO
// ===============================
function finalizarPagamento() {
  const metodo = document.querySelector('input[name="pagamento"]:checked').value;
  const total = calcularTotal();

  if (metodo === "pix") {
    iniciarPix(total);
  }

  if (metodo === "cartao") {
    iniciarCartao(total);
  }
}

// ===============================
// PIX
// ===============================
function iniciarPix(total) {
  alert(
    `PIX GERADO ✅\n\nValor: ${total.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    })}\n\n(Aqui entra Mercado Pago)`
  );

  // 👉 Integração Mercado Pago aqui
}

// ===============================
// CARTÃO
// ===============================
function iniciarCartao(total) {
  alert(
    `Pagamento com CARTÃO 💳\n\nValor: ${total.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    })}\n\n(Aqui entra Checkout Pro)`
  );

  // 👉 Integração Mercado Pago aqui
}

// ===============================
calcularTotal();
