// ==================
// ESTADO DO CARRINHO
// ==================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ==================
// ABRIR / FECHAR
// ==================
function toggleCart() {
  const cartElement = document.getElementById("cart");
  cartElement.classList.toggle("active");
}

// ==================
// ADICIONAR PRODUTO
// ==================
function addToCart(product, price) {
  cart.push({ product, price });
  salvarCarrinho();
  updateCart();
}

// ==================
// REMOVER PRODUTO
// ==================
function removeFromCart(index) {
  cart.splice(index, 1);
  salvarCarrinho();
  updateCart();
}

// ==================
// ATUALIZAR CARRINHO
// ==================
function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  if (!cartItems || !cartTotal) return;

  cartItems.innerHTML = "";

  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.product} - R$ ${item.price.toFixed(2)}
      <button onclick="removeFromCart(${index})">🗑️</button>
    `;
    cartItems.appendChild(li);
  });

  const total = calcularTotal();
  cartTotal.textContent = `Total: R$ ${total.toFixed(2)}`;
}

// ==================
// UTILITÁRIOS
// ==================
function calcularTotal() {
  return cart.reduce((sum, item) => sum + item.price, 0);
}

function salvarCarrinho() {
  localStorage.setItem("cart", JSON.stringify(cart));
  localStorage.setItem("total", calcularTotal());
}

// ==================
// INICIALIZA
// ==================
updateCart();
