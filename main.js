/* ============================================================
   main.js — Script Principal de Interface
   Inicializa comportamentos globais da página:
   - Menu mobile (hambúrguer)
   - Exibição dos produtos em destaque na homepage
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

    /* ──────────────────────────────────────────
       MENU MOBILE (Hambúrguer)
       Alterna a classe "active" no nav-menu ao
       clicar no botão de menu mobile.
       Também troca o ícone fa-bars ↔ fa-times.
       ────────────────────────────────────────── */
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function () {
            // Abre/fecha o menu adicionando/removendo classe "active"
            navMenu.classList.toggle('active');

            // Troca o ícone conforme estado do menu
            const icon = this.querySelector('i');
            const isOpen = navMenu.classList.contains('active');
            icon.classList.toggle('fa-bars', !isOpen);
            icon.classList.toggle('fa-times', isOpen);
        });

        /* Fecha o menu ao clicar em qualquer link dentro dele
           (importante para navegação mobile fluída) */
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            });
        });
    }

    /* ──────────────────────────────────────────
       PRODUTOS EM DESTAQUE (Homepage)
       Só executa se o container #featuredProducts
       existir na página (apenas index.html).
       ────────────────────────────────────────── */
    const featuredContainer = document.getElementById('featuredProducts');
    if (featuredContainer) {
        displayFeaturedProducts();
    }

});

/* ──────────────────────────────────────────
   displayFeaturedProducts()
   Busca os 4 primeiros produtos via getFeaturedProducts()
   e renderiza os cards HTML no container #featuredProducts.
   Os cards incluem imagem, nome, descrição, preço e
   botão "Adicionar" que chama addToCart(id).
   ────────────────────────────────────────── */
function displayFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    const products = getFeaturedProducts(4); // Apenas 4 destaques na homepage

    container.innerHTML = products.map(product => `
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
   formatCategoryLabel(category)
   Converte o slug da categoria para exibição
   amigável no badge do card de produto.
   Ex: "placa-video" → "Placa de Vídeo"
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
