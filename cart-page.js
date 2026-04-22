/* ============================================================
   cart-page.js — Página do Carrinho de Compras
   Renderiza os itens do carrinho, permite alterar
   quantidades e remover itens, e calcula o resumo
   financeiro com frete dinâmico.
   ============================================================ */

/* ──────────────────────────────────────────
   INICIALIZAÇÃO
   Exibe os itens assim que o DOM estiver pronto.
   Também conecta o botão de checkout.
   ────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function () {
    displayCartItems();

    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', handleCheckout);
    }
});

/* ──────────────────────────────────────────
   displayCartItems()
   Verifica se o carrinho tem itens:
   - Vazio: mostra a div #emptyCart
   - Com itens: mostra #cartContent e renderiza
     cada item em #cartItemsList, depois atualiza
     o resumo financeiro.
   ────────────────────────────────────────── */
function displayCartItems() {
    const cartItems    = getCart();
    const emptyCart    = document.getElementById('emptyCart');
    const cartContent  = document.getElementById('cartContent');
    const cartItemsList = document.getElementById('cartItemsList');

    if (cartItems.length === 0) {
        // Exibe estado vazio e oculta o conteúdo
        emptyCart.style.display   = 'flex';
        cartContent.style.display = 'none';
        return;
    }

    // Exibe conteúdo e oculta estado vazio
    emptyCart.style.display   = 'none';
    cartContent.style.display = 'grid';

    // Renderiza cada item do carrinho como card
    cartItemsList.innerHTML = cartItems.map(item => `
        <div class="cart-item">
            <!-- Imagem do produto -->
            <img src="${item.image}" alt="${item.name}">

            <!-- Nome e preço unitário -->
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p class="cart-item-price">${formatPrice(item.price)} / unidade</p>
            </div>

            <!-- Controles de quantidade: botões − e + com input numérico -->
            <div class="cart-item-quantity">
                <button onclick="updateItemQuantity(${item.id}, ${item.quantity - 1})" class="qty-btn" aria-label="Diminuir">
                    <i class="fas fa-minus"></i>
                </button>
                <input type="number" value="${item.quantity}" min="1"
                       onchange="updateItemQuantity(${item.id}, this.value)"
                       class="qty-input" aria-label="Quantidade">
                <button onclick="updateItemQuantity(${item.id}, ${item.quantity + 1})" class="qty-btn" aria-label="Aumentar">
                    <i class="fas fa-plus"></i>
                </button>
            </div>

            <!-- Total deste item (preço × quantidade) -->
            <div class="cart-item-total">
                ${formatPrice(item.price * item.quantity)}
            </div>

            <!-- Botão de remover item -->
            <button onclick="removeItem(${item.id})" class="remove-btn" aria-label="Remover item">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');

    // Atualiza os valores do resumo lateral
    updateCartSummary();
}

/* ──────────────────────────────────────────
   updateItemQuantity(productId, quantity)
   Atualiza a quantidade de um item.
   Se quantity < 1, remove o item do carrinho.
   Re-renderiza o carrinho após a mudança.
   ────────────────────────────────────────── */
function updateItemQuantity(productId, quantity) {
    quantity = parseInt(quantity);

    if (quantity < 1) {
        removeItem(productId); // Remove se tentar ir a 0
        return;
    }

    updateQuantity(productId, quantity);
    displayCartItems(); // Re-renderiza com novos valores
}

/* ──────────────────────────────────────────
   removeItem(productId)
   Pede confirmação antes de remover o item.
   Se confirmado, remove e re-renderiza.
   ────────────────────────────────────────── */
function removeItem(productId) {
    if (confirm('Deseja remover este item do carrinho?')) {
        removeFromCart(productId);
        displayCartItems();
    }
}

/* ──────────────────────────────────────────
   updateCartSummary()
   Calcula e exibe subtotal, frete e total.
   Regra de frete:
   - Compras acima de R$ 500 → frete grátis
   - Abaixo disso → R$ 50 de frete
   ────────────────────────────────────────── */
function updateCartSummary() {
    const subtotal = getCartTotal();
    const shipping = subtotal > 0 ? (subtotal > 500 ? 0 : 50) : 0;
    const total    = subtotal + shipping;

    document.getElementById('subtotal').textContent = formatPrice(subtotal);
    document.getElementById('shipping').textContent =
        (shipping === 0 && subtotal > 0) ? 'Grátis 🎉' : formatPrice(shipping);
    document.getElementById('total').textContent = formatPrice(total);
}

/* ──────────────────────────────────────────
   handleCheckout()
   Verifica se o carrinho tem itens e exibe
   um alerta com o valor total + frete.
   (Funcionalidade de pagamento real seria
   integrada aqui com um gateway de pagamento.)
   ────────────────────────────────────────── */
function handleCheckout() {
    if (getCart().length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }

    const subtotal = getCartTotal();
    const shipping = subtotal > 500 ? 0 : 50;
    const total    = subtotal + shipping;

    alert(
        '✅ Pedido recebido!\n\n' +
        'Subtotal: ' + formatPrice(subtotal) + '\n' +
        'Frete: '    + (shipping === 0 ? 'Grátis' : formatPrice(shipping)) + '\n' +
        'Total: '    + formatPrice(total) + '\n\n' +
        'Funcionalidade de pagamento em desenvolvimento.'
    );
}
