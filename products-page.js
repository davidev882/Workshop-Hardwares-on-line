/* ============================================================
   products-page.js — Página de Produtos
   Gerencia a renderização e filtragem do grid de produtos
   na página produtos.html. Conecta os filtros de categoria
   e ordenação com o array de produtos.
   ============================================================ */

/* Estado atual dos produtos exibidos na tela */
let currentProducts = [];

/* ──────────────────────────────────────────
   INICIALIZAÇÃO
   Aguarda o DOM estar pronto, depois carrega
   todos os produtos e configura os filtros.
   ────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function () {
    currentProducts = getProducts(); // Carrega catálogo completo
    displayProducts();               // Renderiza o grid
    setupFilters();                  // Ativa os listeners dos selects
});

/* ──────────────────────────────────────────
   displayProducts(productsToDisplay)
   Renderiza o array de produtos no grid #productsGrid.
   Se nenhum produto for passado, usa currentProducts.
   Exibe mensagem "Nenhum produto encontrado" se vazio.
   ────────────────────────────────────────── */
function displayProducts(productsToDisplay = currentProducts) {
    const container = document.getElementById('productsGrid');

    // Exibe mensagem se nenhum produto corresponder ao filtro
    if (productsToDisplay.length === 0) {
        container.innerHTML = '<p class="no-products">Nenhum produto encontrado para este filtro.</p>';
        return;
    }

    // Renderiza os cards de produto via template string
    container.innerHTML = productsToDisplay.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <span class="product-badge">${formatCategoryLabel(product.category)}</span>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">${formatPrice(product.price)}</span>
                    <button class="btn btn-primary btn-sm" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i> Adicionar
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

/* ──────────────────────────────────────────
   setupFilters()
   Adiciona listeners de "change" nos selects
   de categoria e ordenação. Ao mudar qualquer
   select, chama applyFilters() para re-renderizar.
   ────────────────────────────────────────── */
function setupFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    const sortFilter     = document.getElementById('sortFilter');

    if (categoryFilter) categoryFilter.addEventListener('change', applyFilters);
    if (sortFilter)     sortFilter.addEventListener('change', applyFilters);
}

/* ──────────────────────────────────────────
   applyFilters()
   Lê os valores atuais dos selects e:
   1. Filtra o catálogo pela categoria selecionada.
   2. Ordena o resultado pela opção de sort.
   3. Atualiza currentProducts e re-renderiza.
   ────────────────────────────────────────── */
function applyFilters() {
    const categoryValue = document.getElementById('categoryFilter').value;
    const sortValue     = document.getElementById('sortFilter').value;

    // Começa com o catálogo completo
    let filtered = getProducts();

    /* ── Filtro de Categoria ──
       "all" mostra todos; qualquer outro valor
       filtra pelo campo category do produto. */
    if (categoryValue !== 'all') {
        filtered = filtered.filter(p => p.category === categoryValue);
    }

    /* ── Filtro de Ordenação ──
       Cria cópia para não mutar o array original. */
    const sorted = [...filtered];

    switch (sortValue) {
        case 'price-asc':
            sorted.sort((a, b) => a.price - b.price);   // Menor preço primeiro
            break;
        case 'price-desc':
            sorted.sort((a, b) => b.price - a.price);   // Maior preço primeiro
            break;
        case 'name':
            sorted.sort((a, b) => a.name.localeCompare(b.name)); // Alfabético
            break;
        default:
            break; // "default" mantém ordem original do catálogo
    }

    // Atualiza o estado e re-renderiza
    currentProducts = sorted;
    displayProducts(sorted);
}

/* ──────────────────────────────────────────
   formatCategoryLabel(category)
   Converte o slug da categoria para label legível.
   Compartilhado também em main.js para os cards
   da homepage.
   ────────────────────────────────────────── */
function formatCategoryLabel(category) {
    const labels = {
        'processador':  'Processador',
        'placa-video':  'Placa de Vídeo',
        'memoria':      'Memória RAM',
        'armazenamento':'Armazenamento',
        'placa-mae':    'Placa-Mãe',
        'fonte':        'Fonte'
    };
    return labels[category] || category;
}
