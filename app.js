
// ================================================================
// app.js - Arquivo JavaScript da Pizzaria Fatec
// Manipula o carrinho, adiciona itens, calcula total e atualiza DOM
// ================================================================

// Carrinho armazenará objetos:
// { sabor: "Calabresa", preco: 45 }
let carrinho = [];

// Seletores do Cardápio
const botoes = document.querySelectorAll(".botao-pedir");

// Seletores do Carrinho
const listaCarrinho = document.getElementById("lista-carrinho");
const totalCarrinho = document.getElementById("total");
const btnFinalizar = document.getElementById("btn-finalizar");

// Seletores do Modal
const modalResumo = document.getElementById("modal-resumo");
const btnFecharModal = document.getElementById("btn-fechar");
const btnConfirmarPedido = document.getElementById("btn-confirmar");
const listaResumo = document.getElementById("lista-resumo");
const resumoTotal = document.getElementById("resumo-total");
const resumoQuantidade = document.getElementById("resumo-quantidade");

// ================================================================
// Função: atualizarCarrinho()
// Atualiza visualmente a lista e soma total.
// ================================================================
function atualizarCarrinho() {
    listaCarrinho.innerHTML = "";  // limpa a lista antes de atualizar
    let soma = 0;

    carrinho.forEach((item, index) => {
        soma += item.preco;

        // cria um elemento de item
        const li = document.createElement("li");
        li.classList.add("item-carrinho");
        
        // Texto do item (sabor e preço)
        const spanTexto = document.createElement("span");
        spanTexto.textContent = `${item.sabor} — R$ ${item.preco.toFixed(2)}`;
        li.appendChild(spanTexto);

        // Botão de remover
        const btnRemover = document.createElement("button");
        btnRemover.textContent = "Remover";
        btnRemover.classList.add("botao-remover");
        
        // Evento para remover o item específico através do índice
        btnRemover.addEventListener("click", () => {
            removerDoCarrinho(index);
        });

        li.appendChild(btnRemover);
        listaCarrinho.appendChild(li);
    });

    totalCarrinho.textContent = `Total: R$ ${soma.toFixed(2)}`;

    // Desabilitar o botão de finalizar se o carrinho estiver vazio
    btnFinalizar.disabled = carrinho.length === 0;
    btnFinalizar.style.opacity = carrinho.length === 0 ? "0.5" : "1";
    btnFinalizar.style.cursor = carrinho.length === 0 ? "not-allowed" : "pointer";
}

// ================================================================
// Função: removerDoCarrinho(index)
// Remove o item do array e atualiza a interface
// ================================================================
function removerDoCarrinho(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

// ================================================================
// Função: abrirModal()
// Preenche o resumo e exibe o modal
// ================================================================
function abrirModal() {
    if (carrinho.length === 0) return;

    listaResumo.innerHTML = "";
    let soma = 0;

    carrinho.forEach(item => {
        soma += item.preco;
        const li = document.createElement("li");
        li.innerHTML = `<span>${item.sabor}</span> <span>R$ ${item.preco.toFixed(2)}</span>`;
        listaResumo.appendChild(li);
    });

    resumoQuantidade.textContent = `Itens no carrinho: ${carrinho.length}`;
    resumoTotal.textContent = `Total: R$ ${soma.toFixed(2)}`;
    
    modalResumo.style.display = "flex";
}

// ================================================================
// Função: fecharModal()
// Oculta o modal
// ================================================================
function fecharModal() {
    modalResumo.style.display = "none";
}

// ================================================================
// Função: confirmarPedido()
// Limpa o carrinho e avisa o usuário
// ================================================================
function confirmarPedido() {
    alert("Pedido confirmado com sucesso! Obrigado por escolher a Pizzaria Fatec.");
    carrinho = [];
    atualizarCarrinho();
    fecharModal();
}

// ================================================================
// EVENTOS
// ================================================================

// Adicionar pizza ao carrinho
botoes.forEach(botao => {
    botao.addEventListener("click", function (event) {
        event.preventDefault();
        let sabor = this.dataset.sabor;
        let preco = Number(this.dataset.preco);
        carrinho.push({ sabor, preco });
        atualizarCarrinho();
    });
});

// Controle do Modal
btnFinalizar.addEventListener("click", abrirModal);
btnFecharModal.addEventListener("click", fecharModal);
btnConfirmarPedido.addEventListener("click", confirmarPedido);

// Fechar modal ao clicar fora do conteúdo
window.addEventListener("click", (event) => {
    if (event.target === modalResumo) {
        fecharModal();
    }
});

// Inicialização
atualizarCarrinho();
