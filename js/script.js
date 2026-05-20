// ========== CARDÁPIO COMPLETO ==========
const menuData = [
    // Sorvetes Caseiros
    { name: "Creme Napolitano", price: "R$ 18,90", desc: "Camadas de morango, chocolate e baunilha natural. Clássico irresistível.", category: "sorvetes caseiros", sabor: "Napolitano" },
    { name: "Pistache com Pedacinhos", price: "R$ 21,90", desc: "Sorvete cremoso de pistache italiano com crunchy de pistache.", category: "sorvetes caseiros", sabor: "Pistache" },
    { name: "Doce de Leite Trentino", price: "R$ 19,90", desc: "Leite caramelizado artesanal, textura aveludada.", category: "sorvetes caseiros", sabor: "Doce de Leite" },
    
    // Sorvetes Premium
    { name: "Frutas Vermelhas", price: "R$ 17,50", desc: "Framboesa, morango e groselha com pedaços de fruta.", category: "sorvetes", sabor: "Frutas Vermelhas" },
    { name: "Chocolate Belga 70%", price: "R$ 19,00", desc: "Intenso e cremoso, feito com cacau belga.", category: "sorvetes", sabor: "Chocolate" },
    { name: "Manga com Maracujá", price: "R$ 17,00", desc: "Refrescante e tropical, polpa de manga e maracujá.", category: "sorvetes", sabor: "Manga/Maracujá" },
    
    // Picolés
    { name: "Picolé de Coco Queimado", price: "R$ 12,90", desc: "Coco tostado com leite condensado, cobertura crocante.", category: "picolé", sabor: "Coco Queimado" },
    { name: "Picolé Romeu & Julieta", price: "R$ 11,50", desc: "Goiabada cascão com cream cheese e pedaços de queijo.", category: "picolé", sabor: "Goiabada com Queijo" },
    { name: "Picolé Amarena", price: "R$ 13,90", desc: "Cereja em calda e chocolate branco, crocante.", category: "picolé", sabor: "Cereja Amarena" },
    
    // Gelados
    { name: "Açaí na Tigela", price: "R$ 24,90", desc: "Açaí cremoso com granola, banana, leite em pó e calda de guaraná.", category: "gelados", sabor: "Açaí Power" },
    { name: "Sorbet de Limão Siciliano", price: "R$ 16,90", desc: "Sem lactose, refrescante e intenso.", category: "gelados", sabor: "Limão Siciliano" },
    { name: "Frozen Yogurt Grego", price: "R$ 18,50", desc: "Iogurte natural com mel e raspas de laranja.", category: "gelados", sabor: "Yogurt com Mel" },
    
    // Doces Gelados
    { name: "Pavê de Morango Gelado", price: "R$ 15,90", desc: "Camadas de creme, morango e biscoito champanhe.", category: "doces gelados", sabor: "Morango com Chantilly" },
    { name: "Trufa Gelada de Ninho", price: "R$ 9,90", desc: "Leite ninho com nutella, cobertura de chocolate ao leite.", category: "doces gelados", sabor: "Ninho com Nutella" },
    { name: "Mousse de Maracujá Frozen", price: "R$ 14,50", desc: "Leve e aerado, calda de maracujá real.", category: "doces gelados", sabor: "Maracujá" },
    
    // Bolos Gelados
    { name: "Bolo Gelado de Sorvete", price: "R$ 32,00", desc: "Massa fofinha com recheio de creme e sorvete de baunilha, finalizado com calda.", category: "bolos gelados", sabor: "Creme com Calda de Morango" },
    { name: "Torta Alemã Frozen", price: "R$ 28,90", desc: "Biscoito maisena, mousse de chocolate, cobertura de chantilly.", category: "bolos gelados", sabor: "Chocolate Tradicional" },
    { name: "Brownie com Sorvete", price: "R$ 24,90", desc: "Brownie denso + bola de sorvete de creme e calda quente.", category: "bolos gelados", sabor: "Brownie Choc" },
    
    // Bebidas Geladas
    { name: "Milkshake Napolitano", price: "R$ 16,90", desc: "Mistura de morango, chocolate e baunilha com chantilly.", category: "bebidas geladas", sabor: "Napolitano" },
    { name: "Limonada Suíça", price: "R$ 12,00", desc: "Limão, hortelã, leite condensado e gelo.", category: "bebidas geladas", sabor: "Limonada Refrescante" },
    { name: "Frapê de Café Caramelo", price: "R$ 14,90", desc: "Café espresso, leite, calda de caramelo e gelo cremoso.", category: "bebidas geladas", sabor: "Coffee Caramel" },
    { name: "Smoothie de Frutas Vermelhas", price: "R$ 15,90", desc: "Morango, mirtilo, iogurte natural e gelo.", category: "bebidas geladas", sabor: "Berry Mix" }
];

// Categorias ordenadas
const categoriesOrder = [
    { id: "sorvetes caseiros", label: "Sorvetes Caseiros", icon: "fas fa-home", emoji: "🍨" },
    { id: "sorvetes", label: "Sorvetes", icon: "fas fa-ice-cream", emoji: "🍧" },
    { id: "picolé", label: "Picolés", icon: "fas fa-bars", emoji: "🍡" },
    { id: "gelados", label: "Gelados", icon: "fas fa-snowflake", emoji: "❄️" },
    { id: "doces gelados", label: "Doces Gelados", icon: "fas fa-candy-cane", emoji: "🍬" },
    { id: "bolos gelados", label: "Bolos Gelados", icon: "fas fa-cake-candles", emoji: "🎂" },
    { id: "bebidas geladas", label: "Bebidas Geladas", icon: "fas fa-mug-hot", emoji: "🥤" }
];

// Função para criar card do produto
function createCard(product) {
    const card = document.createElement("div");
    card.className = "card-item";
    
    let catDisplay = "";
    if (product.category === "sorvetes caseiros") catDisplay = "🏡 Caseiro";
    else if (product.category === "sorvetes") catDisplay = "🍦 Premium";
    else if (product.category === "picolé") catDisplay = "🍡 Picolé";
    else if (product.category === "gelados") catDisplay = "❄️ Gelado";
    else if (product.category === "doces gelados") catDisplay = "🍬 Doce Gelado";
    else if (product.category === "bolos gelados") catDisplay = "🎂 Bolo Gelado";
    else if (product.category === "bebidas geladas") catDisplay = "🥤 Gelada";
    
    card.innerHTML = `
        <div class="product-name">
            <span>${product.name}</span>
            <span class="product-price">${product.price}</span>
        </div>
        <div class="product-desc">
            ${product.desc}<br>
            <span style="font-size:0.8rem; font-weight:500; display: inline-block; margin-top: 6px;">🍧 Sabor: ${product.sabor}</span>
        </div>
        <div class="product-cat-badge">
            <i class="fas fa-tag"></i> ${catDisplay}
        </div>
    `;
    return card;
}

// Função para renderizar o menu
function renderMenu(activeCategory = "all") {
    const container = document.getElementById("menuContainer");
    if (!container) {
        console.error("Container menuContainer não encontrado!");
        return;
    }
    container.innerHTML = "";

    if (activeCategory === "all") {
        // Mostra todas as categorias
        for (let cat of categoriesOrder) {
            const itemsInCat = menuData.filter(item => item.category === cat.id);
            if (itemsInCat.length === 0) continue;
            
            const sectionDiv = document.createElement("div");
            sectionDiv.className = "menu-section";
            sectionDiv.innerHTML = `
                <div class="section-title">
                    <i class="${cat.icon}"></i> ${cat.emoji} ${cat.label}
                </div>
                <div class="cards-grid"></div>
            `;
            container.appendChild(sectionDiv);
            
            const grid = sectionDiv.querySelector(".cards-grid");
            itemsInCat.forEach(item => {
                grid.appendChild(createCard(item));
            });
        }
    } else {
        // Mostra apenas a categoria selecionada
        const targetCat = categoriesOrder.find(c => c.id === activeCategory);
        if (targetCat) {
            const filteredItems = menuData.filter(item => item.category === activeCategory);
            const sectionDiv = document.createElement("div");
            sectionDiv.className = "menu-section";
            sectionDiv.innerHTML = `
                <div class="section-title">
                    <i class="${targetCat.icon}"></i> ${targetCat.emoji} ${targetCat.label}
                </div>
                <div class="cards-grid"></div>
            `;
            container.appendChild(sectionDiv);
            
            const grid = sectionDiv.querySelector(".cards-grid");
            filteredItems.forEach(item => {
                grid.appendChild(createCard(item));
            });
        } else {
            renderMenu("all");
        }
    }
}

// Função para construir os botões de atalho
function buildShortcuts() {
    const shortcutsDiv = document.getElementById("categoryShortcuts");
    if (!shortcutsDiv) {
        console.error("Container categoryShortcuts não encontrado!");
        return;
    }
    shortcutsDiv.innerHTML = "";
    
    // Botão Todos
    const allBtn = document.createElement("button");
    allBtn.className = "cat-btn";
    allBtn.innerHTML = `<i class="fas fa-th-large"></i> Todos`;
    allBtn.setAttribute("data-cat", "all");
    allBtn.addEventListener("click", (e) => {
        e.preventDefault();
        setActiveShortcut("all");
        renderMenu("all");
        window.scrollTo({ top: 250, behavior: "smooth" });
    });
    shortcutsDiv.appendChild(allBtn);
    
    // Botões por categoria
    categoriesOrder.forEach(cat => {
        const btn = document.createElement("button");
        btn.className = "cat-btn";
        btn.innerHTML = `<i class="${cat.icon}"></i> ${cat.emoji} ${cat.label}`;
        btn.setAttribute("data-cat", cat.id);
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            setActiveShortcut(cat.id);
            renderMenu(cat.id);
            window.scrollTo({ top: 250, behavior: "smooth" });
        });
        shortcutsDiv.appendChild(btn);
    });
}

// Função para marcar o atalho ativo
function setActiveShortcut(activeCat) {
    const btns = document.querySelectorAll(".cat-btn");
    btns.forEach(btn => {
        const btnCat = btn.getAttribute("data-cat");
        if (btnCat === activeCat) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });
}

// Função do botão scroll top
function initScrollTop() {
    const scrollBtn = document.getElementById("scrollTopBtn");
    if (!scrollBtn) return;
    
    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            scrollBtn.classList.add("show");
        } else {
            scrollBtn.classList.remove("show");
        }
    });
    
    scrollBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// Inicialização
document.addEventListener("DOMContentLoaded", function() {
    console.log("Site inicializado com sucesso!");
    buildShortcuts();
    renderMenu("all");
    setActiveShortcut("all");
    initScrollTop();
});