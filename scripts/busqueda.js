 
/* ==========================================
   SURl'S ORDERNOW
   BUSCADOR GENERAL
========================================== */
 
document.addEventListener('DOMContentLoaded', () => {
 
    const input = document.getElementById('searchInput');
    const results = document.getElementById('searchResults');
    const title = document.getElementById('searchTitle');
    const message = document.getElementById('searchMessage');
 
    if (!input || !results) return;
 
    // Obtener búsqueda de la URL.
    const params = new URLSearchParams(window.location.search);
 
    const query = params.get('q') || '';
 
    input.value = query;
 
    title.textContent = query
        ? 'Resultados para: ' + query
        : 'Buscar productos';
 
    // Normalizar texto.
    function normalize(text) {
 
        return String(text || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .trim();
 
    }
 
    // Buscar productos.
    function searchAllProducts() {
 
        const search = normalize(query);
 
        if (!search) {
            message.textContent = 'Escribe algo para comenzar a buscar.';
            return [];
        }
 
        return PRODUCTS.filter(product => {
 
            const information = normalize(
                product.name + ' ' +
                product.description + ' ' +
                product.category + ' ' +
                (product.restaurant || '')
            );
 
            return information.includes(search);
 
        });
 
    }
 
    // Mostrar resultados.
    function renderResults() {
 
        const found = searchAllProducts();
 
        results.innerHTML = '';
 
        if (!found.length) {
 
            message.textContent =
                'No encontramos resultados para tu búsqueda.';
 
            results.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">🔎</div>
 
                    <h2>No encontramos resultados</h2>
 
                    <p class="muted">
                        Intenta buscar otro producto o categoría.
                    </p>
 
                    <a href="index.html"
                       class="btn"
                       style="margin-top:18px">
                        Explorar menú
                    </a>
                </div>
            `;
 
            return;
 
        }
 
        message.textContent =
            'Encontramos ' + found.length +
            ' producto(s) para tu búsqueda.';
 
        found.forEach(product => {
 
            const card = document.createElement('article');
 
            card.className = 'product-card';
 
            card.innerHTML = `
                <div class="product-card__image">
 
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy">
 
                </div>
 
                <div class="product-card__body">
 
                    <h3>${product.name}</h3>
 
                    <p class="product-card__desc">
                        ${product.description}
                    </p>
 
                    <div class="product-card__bottom">
 
                        <span class="price">
                            ${money(product.price)}
                        </span>
 
                        <div class="product-card__actions">
 
                            <button
                                class="icon-btn"
                                data-favorite="${product.id}"
                                aria-label="Añadir a favoritos">
                                ♡
                            </button>
 
                            <button
                                class="btn"
                                data-add="${product.id}"
                                style="padding:8px 12px">
                                Añadir
                            </button>
 
                        </div>
 
                    </div>
 
                </div>
            `;
 
            results.appendChild(card);
 
        });
 
        // Actualizar corazones.
        paintFavoriteButtons();
 
    }
 
    renderResults();
 
});
 