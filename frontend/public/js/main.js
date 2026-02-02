/* =========================
   PRODUTOS
   ========================= */

const produtos = [
  { id: 1, nome: "Notebook Dell i5", descricao: "Risco leve.", precoNormal: 3500, precoAvaria: 2499, imagem: "./images/produtos/notebook-dell.jpg" },
  { id: 2, nome: "Monitor LG 27''", descricao: "Mancha leve.", precoNormal: 2200, precoAvaria: 1599, imagem: "./images/produtos/monitor-lg.jpg" },
  { id: 3, nome: "Cadeira Gamer", descricao: "Arranhão.", precoNormal: 2800, precoAvaria: 1999, imagem: "./images/produtos/cadeira-gamer.jpg" },
  { id: 4, nome: "TV Samsung 50''", descricao: "Risco traseiro.", precoNormal: 3200, precoAvaria: 2399, imagem: "./images/produtos/tv-50.jpg" },
  { id: 5, nome: "Geladeira Brastemp", descricao: "Amassado lateral.", precoNormal: 4100, precoAvaria: 2999, imagem: "./images/produtos/geladeira.jpg" }
];

/* =========================
   CARRINHO
   ========================= */

let carrinho = [];

const btnCarrinho = document.querySelector(".btn-cart");
const modal = document.querySelector(".cart-modal");
const btnFechar = document.querySelector(".btn-close");
const cartItemsContainer = document.querySelector(".cart-items");
const cartTotal = document.getElementById("cartTotal");
const btnCheckout = document.getElementById("btnCheckout");

/* =========================
   RENDER PRODUTOS
   ========================= */

function renderizarProdutos() {
  const grid = document.querySelector(".products__grid");
  grid.innerHTML = "";

  produtos.forEach(produto => {
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <span class="badge">AVARIA</span>
      <img src="${produto.imagem}" />
      <h3>${produto.nome}</h3>
      <p class="description">${produto.descricao}</p>
      <div class="price">
        <span class="old">R$ ${produto.precoNormal.toLocaleString("pt-BR")}</span>
        <span class="current">R$ ${produto.precoAvaria.toLocaleString("pt-BR")}</span>
      </div>
      <button class="btn btn-buy" data-id="${produto.id}">Adicionar ao carrinho</button>
    `;

    grid.appendChild(card);
  });

  ativarBotoes();
}

/* =========================
   EVENTOS
   ========================= */

function ativarBotoes() {
  document.querySelectorAll(".products .btn-buy").forEach(btn => {
    btn.onclick = () => {
      const id = Number(btn.dataset.id);
      const produto = produtos.find(p => p.id === id);
      carrinho.push(produto);
      atualizarCarrinho();
    };
  });
}

btnCarrinho.onclick = () => {
  modal.classList.remove("hidden");
  renderizarCarrinho();
};

btnFechar.onclick = () => modal.classList.add("hidden");

/* =========================
   CARRINHO UI
   ========================= */

function atualizarCarrinho() {
  btnCarrinho.textContent = `Carrinho (${carrinho.length})`;
}

function renderizarCarrinho() {
  cartItemsContainer.innerHTML = "";
  let total = 0;

  carrinho.forEach((p, i) => {
    total += p.precoAvaria;
    cartItemsContainer.innerHTML += `
      <div class="cart-item">
        <span>${p.nome}</span>
        <span>R$ ${p.precoAvaria.toLocaleString("pt-BR")}
          <button onclick="removerItem(${i})">✖</button>
        </span>
      </div>`;
  });

  cartTotal.textContent = `R$ ${total.toLocaleString("pt-BR")}`;
}

window.removerItem = index => {
  carrinho.splice(index, 1);
  atualizarCarrinho();
  renderizarCarrinho();
};

/* =========================
   CHECKOUT
   ========================= */

btnCheckout.onclick = () => {
  if (carrinho.length === 0) {
    alert("Carrinho vazio");
    return;
  }

  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  window.location.href = "pagamento.html";
};

/* =========================
   INIT
   ========================= */

document.addEventListener("DOMContentLoaded", renderizarProdutos);


// ===============================
// CHECKOUT - MERCADO PAGO
// ===============================

const btnFinalizarCompra = document.querySelector(".cart-actions .btn-buy");

if (btnFinalizarCompra) {
  btnFinalizarCompra.addEventListener("click", async () => {
    if (carrinho.length === 0) {
      alert("Seu carrinho está vazio");
      return;
    }

    const itens = carrinho.map(produto => ({
      nome: produto.nome,
      preco: produto.precoAvaria,
      quantidade: 1
    }));

    try {
      const response = await fetch("http://localhost:3333/pagamento/criar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ itens })
      });

      const data = await response.json();

      if (data.init_point) {
        // 🔥 REDIRECIONA PARA O CHECKOUT DO MERCADO PAGO
        window.location.href = data.init_point;
      } else {
        alert("Erro ao iniciar pagamento");
      }
    } catch (err) {
      console.error(err);
      alert("Erro ao conectar com o servidor");
    }
  });
}
