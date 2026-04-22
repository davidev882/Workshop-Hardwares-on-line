/* ============================================================
   products.js — Catálogo de Produtos
   Contém a lista completa de produtos da loja e funções
   auxiliares para busca, filtragem e formatação de preço.
   ============================================================ */

/* ──────────────────────────────────────────
   CATÁLOGO DE PRODUTOS
   Array com todos os produtos disponíveis.
   Cada objeto contém: id, nome, categoria,
   preço, URL da imagem e descrição curta.
   ────────────────────────────────────────── */
const products = [
    { id: 1,  name: "Intel Core i9-13900K",       category: "processador",  price: 3299.99, image: "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=400", description: "Processador de alto desempenho com 24 núcleos" },
    { id: 2,  name: "AMD Ryzen 9 7950X",           category: "processador",  price: 3599.99, image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400", description: "Processador AMD de última geração" },
    { id: 3,  name: "NVIDIA RTX 4090",             category: "placa-video",  price: 12999.99,image: "https://m.media-amazon.com/images/I/71edk5q7MPL._AC_SX679_.jpg", description: "Placa de vídeo topo de linha para gaming" },
    { id: 4,  name: "AMD RX 7900 XTX",             category: "placa-video",  price: 7999.99, image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400", description: "GPU AMD de alta performance" },
    { id: 5,  name: "Corsair Vengeance 32GB DDR5",  category: "memoria",      price: 899.99,  image: "https://http2.mlstatic.com/D_NQ_NP_2X_689521-MLA99478701794_112025-F.webp", description: "Kit de memória RAM DDR5 de alta velocidade" },
    { id: 6,  name: "Kingston Fury 64GB DDR5",      category: "memoria",      price: 1699.99, image: "https://m.media-amazon.com/images/I/715QXNdKxiL._AC_SX300_SY300_QL70_ML2_.jpg", description: "Memória DDR5 para máximo desempenho" },
    { id: 7,  name: "Samsung 990 Pro 2TB NVMe",     category: "armazenamento",price: 1299.99, image: "https://m.media-amazon.com/images/I/71OWtcxKgvL._AC_SX679_.jpg", description: "SSD NVMe Gen 4 ultra rápido" },
    { id: 8,  name: "WD Black SN850X 1TB",          category: "armazenamento",price: 799.99,  image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=400", description: "SSD NVMe para gaming" },
    { id: 9,  name: "ASUS ROG Strix Z790-E",        category: "placa-mae",    price: 2899.99, image: "https://images.unsplash.com/photo-1591799265444-d66432b91588?w=400", description: "Placa-mãe premium para Intel" },
    { id: 10, name: "MSI MPG X670E Carbon",         category: "placa-mae",    price: 2699.99, image: "https://img.terabyteshop.com.br/produto/g/placa-mae-gigabyte-x870-aorus-elite-wifi7-chipset-x870-amd-am5-atx-ddr5_210597.jpg", description: "Placa-mãe topo de linha para AMD" },
    { id: 11, name: "Corsair RM1000x 1000W",        category: "fonte",        price: 1199.99, image: "https://m.media-amazon.com/images/I/71DvsXvdUkL._AC_SX300_SY300_QL70_ML2_.jpg", description: "Fonte modular 80 Plus Gold" },
    { id: 12, name: "EVGA SuperNOVA 850W",          category: "fonte",        price: 899.99,  image: "https://microgem.fbitsstatic.net/img/p/fonte-kalkan-maxpower-atx-3-1-850w-pcie-5-1-pfc-ativo-80-plus-bronze-mp-0950w-b-108765/297506.jpg?w=420&h=420&v=202603181257&qs=ignore", description: "Fonte 80 Plus Platinum" },
    { id: 13, name: "Intel Core i7-13700K",         category: "processador",  price: 2199.99, image: "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=400", description: "Processador Intel de alto desempenho com 16 núcleos" },
    { id: 14, name: "AMD Ryzen 5 7600X",            category: "processador",  price: 1399.99, image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400", description: "Processador AMD custo-benefício para gaming" },
    { id: 15, name: "NVIDIA RTX 4070 Ti",           category: "placa-video",  price: 5999.99, image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=400", description: "Placa de vídeo de alta performance para 4K" },
    { id: 16, name: "AMD RX 7800 XT",               category: "placa-video",  price: 3799.99, image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400", description: "GPU AMD excelente para 1440p" },
    { id: 17, name: "G.Skill Trident Z5 32GB DDR5", category: "memoria",      price: 999.99,  image: "https://http2.mlstatic.com/D_NQ_NP_2X_628808-MLA99472655940_112025-F.webp", description: "Memória DDR5 RGB de alta frequência" },
    { id: 18, name: "Crucial 16GB DDR4 3200MHz",    category: "memoria",      price: 349.99,  image: "https://images.unsplash.com/photo-1562976540-1502c2145186?w=400", description: "Memória DDR4 confiável para uso geral" },
    { id: 19, name: "Seagate Barracuda 4TB HDD",    category: "armazenamento",price: 499.99,  image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400", description: "HD de alta capacidade para armazenamento" },
    { id: 20, name: "Kingston NV2 500GB NVMe",      category: "armazenamento",price: 299.99,  image: "https://http2.mlstatic.com/D_NQ_NP_2X_733523-MLA99452768590_112025-F.webp", description: "SSD NVMe compacto e acessível" },
    { id: 21, name: "Gigabyte B760M DS3H",          category: "placa-mae",    price: 899.99,  image: "https://images.unsplash.com/photo-1591799265444-d66432b91588?w=400", description: "Placa-mãe Micro-ATX para Intel LGA1700" },
    { id: 22, name: "ASRock B650M Pro RS",          category: "placa-mae",    price: 1199.99, image: "https://m.media-amazon.com/images/I/81QyMksmunL._AC_SX300_SY300_QL70_ML2_.jpg", description: "Placa-mãe AMD AM5 custo-benefício" },
    { id: 23, name: "Cooler Master MWE 650W",       category: "fonte",        price: 549.99,  image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400", description: "Fonte 80 Plus Bronze semi-modular" },
    { id: 24, name: "be quiet! Straight Power 750W",category: "fonte",        price: 749.99,  image: "https://images.unsplash.com/photo-1580584126903-c17d41830450?w=400", description: "Fonte silenciosa 80 Plus Gold" }
];

/* ──────────────────────────────────────────
   getProducts()
   Retorna o array completo de produtos.
   Usada em products-page.js para exibir todos.
   ────────────────────────────────────────── */
function getProducts() {
    return products;
}

/* ──────────────────────────────────────────
   getProductById(id)
   Busca um produto específico pelo seu ID.
   Usada em cart.js ao adicionar ao carrinho.
   ────────────────────────────────────────── */
function getProductById(id) {
    return products.find(p => p.id === id);
}

/* ──────────────────────────────────────────
   getFeaturedProducts(count)
   Retorna os primeiros N produtos do catálogo.
   Usada em main.js para o grid da homepage.
   Padrão: 6 produtos.
   ────────────────────────────────────────── */
function getFeaturedProducts(count = 6) {
    return products.slice(0, count);
}

/* ──────────────────────────────────────────
   formatPrice(price)
   Converte número float para string no formato
   monetário brasileiro: R$ 1.299,99
   Usada em todos os componentes que exibem preço.
   ────────────────────────────────────────── */
function formatPrice(price) {
    return `R$ ${price.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
