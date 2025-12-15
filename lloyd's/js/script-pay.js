// ======================
// DADOS DO CARRINHO
// ======================
const cart = JSON.parse(localStorage.getItem("cart")) || [];
const total = Number(localStorage.getItem("total")) || 0;

// ======================
// ELEMENTOS
// ======================
const listaProdutos = document.getElementById("lista-produtos");
const totalPedido = document.getElementById("total-pedido");
const nomeInput = document.querySelector('input[placeholder="Nome completo"]');
const emailInput = document.querySelector('input[type="email"]');
const botao = document.querySelector(".pay-button");

// ======================
// MOSTRAR PRODUTOS
// ======================
if (listaProdutos) {
  listaProdutos.innerHTML = "";

  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.product} - R$ ${item.price.toFixed(2)}`;
    listaProdutos.appendChild(li);
  });
}

// ======================
// MOSTRAR TOTAL
// ======================
if (totalPedido) {
  totalPedido.textContent = total.toFixed(2);
}

// ======================
// BOTÃO PAGAR
// ======================
if (botao) {
  botao.addEventListener("click", pagar);
}

function pagar() {
  const formaSelecionada = document.querySelector('input[name="payment"]:checked');

  if (nomeInput.value.trim() === "" || emailInput.value.trim() === "") {
    abrirModal("Erro", "Preencha nome e e-mail");
    return;
  }

  if (!formaSelecionada) {
    abrirModal("Erro", "Selecione uma forma de pagamento");
    return;
  }

  if (formaSelecionada.value === "pix") pagamentoPix();
  if (formaSelecionada.value === "cartao") pagamentoCartao();
}

// ======================
// PAGAMENTOS
// ======================
function pagamentoPix() {
  const nome = document.querySelector('input[placeholder="Nome completo"]').value;
  const total = Number(localStorage.getItem("total")) || 0;

  const pixPayload = gerarPixPayload(nome, total);
  gerarQRCode(pixPayload);

  abrirModal(
    "Pagamento via PIX",
    `Olá ${nome} 👋

Valor: R$ ${total.toFixed(2)}

Escaneie o QR Code abaixo para pagar.`
  );
}

// ======================
// MODAL
// ======================
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalText = document.getElementById("modal-text");

function abrirModal(titulo, texto) {
  modalTitle.innerText = titulo;
  modalText.innerText = texto;
  modal.classList.add("active");
}

function fecharModal() {
  modal.classList.remove("active");
}

// ========================
// PIX QR
// ========================
function gerarQRCode(pixPayload) {
  const qrContainer = document.getElementById("qrcode");
  qrContainer.innerHTML = ""; // limpa QR anterior

  new QRCode(qrContainer, {
    text: pixPayload,
    width: 200,
    height: 200
  });
}

function gerarPixPayload(nome, valor) {
  const chavePix = "05063535160"; // sua chave (sem pontos)
  const cidade = "BRASILIA";
  const txid = "PEDIDO123";

  return `
000201
26360014BR.GOV.BCB.PIX
0114${chavePix}
52040000
5303986
54${valor.toFixed(2)}
5802BR
59${nome}
60${cidade}
62
0503${txid}
6304
`.replace(/\s+/g, "");
}
