/* ============================================================
   cart.js — Gerenciamento do Carrinho de Compras
   Responsável por todas as operações CRUD do carrinho:
   adicionar, remover, atualizar quantidade e persistir
   os dados no localStorage do navegador.
   ============================================================ */

/* Estado em memória do carrinho (array de objetos de item) */
let cart = [];

/* ──────────────────────────────────────────
   loadCart()
   Carrega o carrinho salvo do localStorage.
   Executado automaticamente ao carregar o script.
   Se não houver dados salvos, mantém array vazio.
   ────────────────────────────────────────── */
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    updateCartCount();
}

/* ──────────────────────────────────────────
   saveCart()
   Salva o estado atual do carrinho no localStorage
   e atualiza o contador visual no header.
   Chamada após qualquer modificação no carrinho.
   ────────────────────────────────────────── */
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

/* ──────────────────────────────────────────
   addToCart(productId)
   Adiciona um produto ao carrinho.
   - Se o produto já existe: incrementa a quantidade.
   - Se é novo: cria um novo item com quantidade 1.
   Exibe notificação de confirmação ao usuário.
   ────────────────────────────────────────── */
function addToCart(productId) {
    const product = getProductById(productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        // Produto já no carrinho: apenas incrementa
        existingItem.quantity += 1;
    } else {
        // Produto novo: adiciona com quantidade 1
        cart.push({
            id:       product.id,
            name:     product.name,
            price:    product.price,
            image:    product.image,
            quantity: 1
        });
    }

    saveCart();
    showNotification('Produto adicionado ao carrinho!');
}

/* ──────────────────────────────────────────
   removeFromCart(productId)
   Remove completamente um produto do carrinho
   pelo seu ID, independente da quantidade.
   ────────────────────────────────────────── */
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
}

/* ──────────────────────────────────────────
   updateQuantity(productId, quantity)
   Atualiza a quantidade de um item específico.
   Garante mínimo de 1 (nunca permite 0 ou negativo).
   ────────────────────────────────────────── */
function updateQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, quantity); // mínimo: 1
        saveCart();
    }
}

/* ──────────────────────────────────────────
   getCart()
   Retorna o array atual do carrinho.
   Usada por cart-page.js para renderizar os itens.
   ────────────────────────────────────────── */
function getCart() {
    return cart;
}

/* ──────────────────────────────────────────
   getCartTotal()
   Calcula o valor subtotal do carrinho.
   Soma: preço × quantidade de cada item.
   ────────────────────────────────────────── */
function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

/* ──────────────────────────────────────────
   getCartCount()
   Retorna o número total de itens no carrinho
   (somando as quantidades de todos os produtos).
   Usada para exibir o badge no ícone do carrinho.
   ────────────────────────────────────────── */
function getCartCount() {
    return cart.reduce((count, item) => count + item.quantity, 0);
}

/* ──────────────────────────────────────────
   clearCart()
   Esvazia o carrinho completamente.
   Útil após finalizar uma compra.
   ────────────────────────────────────────── */
function clearCart() {
    cart = [];
    saveCart();
}

/* ──────────────────────────────────────────
   updateCartCount()
   Atualiza todos os elementos #cartCount na página.
   Mostra o badge apenas quando há itens (count > 0).
   Suporta múltiplos elementos na mesma página.
   ────────────────────────────────────────── */
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('#cartCount');
    const count = getCartCount();

    cartCountElements.forEach(element => {
        element.textContent = count;
        element.style.display = count > 0 ? 'flex' : 'none';
    });
}

/* ──────────────────────────────────────────
   showNotification(message)
   Cria e exibe um toast de notificação temporário.
   O elemento desliza da direita, fica 2s e some.
   Usa classes CSS para a animação de entrada/saída.
   ────────────────────────────────────────── */
function showNotification(message) {
    // Cria o elemento de notificação
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    // Pequeno delay para iniciar a animação CSS (requestAnimationFrame alternativo)
    setTimeout(() => notification.classList.add('show'), 10);

    // Remove após 2 segundos com fade-out
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

/* ──────────────────────────────────────────
   INICIALIZAÇÃO
   Carrega o carrinho assim que o script é executado.
   ────────────────────────────────────────── */
loadCart();
