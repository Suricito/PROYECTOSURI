/* ==========================================
   SURl'S ORDERNOW
   ARCHIVO: main.js
   Funciones principales de la tienda
========================================== */


/* ==========================================
   1. LISTA DE PRODUCTOS
========================================== */

const PRODUCTS = [

    {
        id: 'p1',
        name: 'Hamburguesa clásica',
        description: 'Carne a la parrilla, queso, lechuga y salsa especial.',
        price: 28,
        category: 'hamburguesa',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80'
    },

    {
        id: 'p2',
        name: 'Doble cheeseburger',
        description: 'Doble carne, doble queso y pan tostado.',
        price: 38,
        category: 'hamburguesa',
        image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=800&q=80'
    },

    {
        id: 'p3',
        name: 'Papas crocantes',
        description: 'Papas doradas con el toque de la casa.',
        price: 15,
        category: 'bebida',
        image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80'
    },

    {
        id: 'p4',
        name: 'Combo OrderNow',
        description: 'Hamburguesa, papas y bebida fría.',
        price: 45,
        category: 'combo',
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80'
    },

    {
        id: 'p5',
        name: 'Pizza personal',
        description: 'Masa horneada, queso y salsa de tomate.',
        price: 32,
        category: 'bebida',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80'
    },

    {
        id: 'p6',
        name: 'Pollo crispy',
        description: 'Pollo crujiente con acompañamiento.',
        price: 34,
        category: 'hamburguesa',
        image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80'
    },

    {
        id: 'p7',
        name: 'Limonada',
        description: 'Bebida refrescante preparada al momento.',
        price: 10,
        category: 'bebida',
        image: 'https://images.unsplash.com/photo-1513558161293-c002e9b3e8b6?auto=format&fit=crop&w=800&q=80'
    },

    {
        id: 'p8',
        name: 'Brownie con helado',
        description: 'Brownie de chocolate con una bola de helado.',
        price: 18,
        category: 'bebida',
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80'
    }

];


/* ==========================================
   2. FUNCIONES PARA LOCALSTORAGE
========================================== */

// Leer información guardada en el navegador.
const read = (key) => {
    return JSON.parse(localStorage.getItem(key) || '[]');
};

// Guardar información en el navegador.
const save = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
};

// Dar formato a los precios.
const money = (n) => {
    return `Bs ${Number(n).toFixed(2)}`;
};


/* ==========================================
   3. ACTUALIZAR CONTADOR DEL CARRITO
========================================== */

function updateCount() {

    const count = read('suriCart').reduce(
        (sum, item) => sum + item.qty,
        0
    );

    document.querySelectorAll('#cartCount').forEach(el => {
        el.textContent = count;
    });

}


/* ==========================================
   4. AGREGAR PRODUCTOS AL CARRITO
========================================== */

function addToCart(id) {

    const cart = read('suriCart');

    const found = cart.find(item => item.id === id);

    if (found) {

        found.qty++;

    } else {

        cart.push({
            id: id,
            qty: 1
        });

    }

    save('suriCart', cart);

    updateCount();

    toast('Producto agregado al carrito');

}


/* ==========================================
   5. ADMINISTRAR FAVORITOS
========================================== */

function toggleFavorite(id) {

    let fav = read('suriFavorites');

    if (fav.includes(id)) {

        fav = fav.filter(item => item !== id);

        toast('Quitado de favoritos');

    } else {

        fav.push(id);

        toast('Añadido a favoritos');

    }

    save('suriFavorites', fav);

    paintFavoriteButtons();

    renderFavorites();

}


/* ==========================================
   6. MENSAJES TEMPORALES
========================================== */

function toast(message) {

    let el = document.getElementById('suriToast');

    if (!el) {

        el = document.createElement('div');

        el.id = 'suriToast';

        el.style.cssText = `
            position:fixed;
            bottom:22px;
            left:50%;
            transform:translateX(-50%);
            background:#111;
            color:#fff;
            padding:12px 20px;
            border-radius:30px;
            z-index:100;
            font-size:13px;
            box-shadow:0 8px 25px #0003;
        `;

        document.body.appendChild(el);

    }

    el.textContent = message;

    el.style.display = 'block';

    clearTimeout(window.suriToastTimer);

    window.suriToastTimer = setTimeout(() => {

        el.style.display = 'none';

    }, 2100);

}


/* ==========================================
   7. ACTUALIZAR BOTONES DE FAVORITOS
========================================== */

function paintFavoriteButtons() {

    const fav = read('suriFavorites');

    document.querySelectorAll('[data-favorite]').forEach(btn => {

        const active = fav.includes(btn.dataset.favorite);

        btn.classList.toggle('is-favorite', active);

        btn.textContent = active ? '♥' : '♡';

    });

}


/* ==========================================
   8. MOSTRAR PRODUCTOS DEL CARRITO
========================================== */

function renderCart() {

    const root = document.getElementById('cartPage');

    if (!root) return;

    const cart = read('suriCart');

    // Comprobar si el carrito está vacío.
    if (!cart.length) {

        root.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🛍️</div>

                <h2>Tu carrito está vacío</h2>

                <p class="muted">
                    Agrega algo rico desde nuestro menú.
                </p>

                <a class="btn" href="index.html" style="margin-top:18px">
                    Explorar menú
                </a>
            </div>
        `;

        return;

    }

    let subtotal = 0;

    // Crear las filas de productos.
    const rows = cart.map(item => {

        const p = PRODUCTS.find(product => product.id === item.id);

        if (!p || item.qty <= 0) return '';

        subtotal += p.price * item.qty;

        return `
            <article class="cart-item">

                <img src="${p.image}" alt="${p.name}">

                <div>

                    <h3>${p.name}</h3>

                    <p>${money(p.price)} c/u</p>

                    <div class="qty">

                        <button
                            data-qty="${p.id}"
                            data-change="-1"
                        >
                            −
                        </button>

                        <b>${item.qty}</b>

                        <button
                            data-qty="${p.id}"
                            data-change="1"
                        >
                            +
                        </button>

                    </div>

                </div>

                <div>

                    <b>${money(p.price * item.qty)}</b>

                    <br>

                    <button
                        class="filter-chip"
                        data-remove="${p.id}"
                        style="margin-top:8px"
                    >
                        Quitar
                    </button>

                </div>

            </article>
        `;

    }).join('');


    // Mostrar el resumen del pedido.
    root.innerHTML = `

        <div class="cart-layout">

            <div class="cart-list">
                ${rows}
            </div>

            <aside class="summary">

                <h2>Resumen del pedido</h2>

                <div class="summary-row">
                    <span>Subtotal</span>
                    <b>${money(subtotal)}</b>
                </div>

                <div class="summary-row">
                    <span>Envío</span>
                    <span>A coordinar</span>
                </div>

                <div class="summary-row summary-total">
                    <span>Total</span>
                    <span>${money(subtotal)}</span>
                </div>

                <button
                    class="btn"
                    id="checkoutBtn"
                    style="width:100%;margin-top:15px"
                >
                    Confirmar pedido
                </button>

                <p class="muted" style="font-size:.75rem;margin-top:10px">
                    Demostración: el pedido no se envía a un restaurante real.
                </p>

            </aside>

        </div>

    `;


    // Aumentar o disminuir cantidades.
    root.querySelectorAll('[data-qty]').forEach(btn => {

        btn.addEventListener('click', () => {

            const c = read('suriCart');

            const it = c.find(item => item.id === btn.dataset.qty);

            if (it) {

                it.qty += Number(btn.dataset.change);

                save(
                    'suriCart',
                    c.filter(item => item.qty > 0)
                );

                renderCart();

                updateCount();

            }

        });

    });


    // Eliminar productos.
    root.querySelectorAll('[data-remove]').forEach(btn => {

        btn.addEventListener('click', () => {

            const cart = read('suriCart').filter(
                item => item.id !== btn.dataset.remove
            );

            save('suriCart', cart);

            renderCart();

            updateCount();

        });

    });


    // Confirmar pedido de demostración.
    document.getElementById('checkoutBtn').addEventListener('click', () => {

        toast('¡Pedido de demostración listo! Contacta al negocio para coordinar.');

    });

}


/* ==========================================
   9. MOSTRAR PRODUCTOS FAVORITOS
========================================== */

function renderFavorites() {

    const root = document.getElementById('favoritesPage');

    if (!root) return;

    const fav = read('suriFavorites');

    const chosen = PRODUCTS.filter(product => fav.includes(product.id));


    // Comprobar si existen favoritos.
    if (!chosen.length) {

        root.innerHTML = `

            <div class="empty-state">

                <div class="empty-icon">♡</div>

                <h2>Aún no tienes favoritos</h2>

                <p class="muted">
                    Presiona el corazón en cualquier producto para guardarlo.
                </p>

                <a class="btn" href="index.html" style="margin-top:18px">
                    Ver productos
                </a>

            </div>

        `;

        return;

    }


    // Mostrar los productos favoritos.
    root.innerHTML = `

        <div class="product-grid">

            ${chosen.map(p => `

                <article class="product-card">

                    <div class="product-card__image">

                        <img src="${p.image}" alt="${p.name}">

                    </div>

                    <div class="product-card__body">

                        <h3>${p.name}</h3>

                        <p class="product-card__desc">
                            ${p.description}
                        </p>

                        <div class="product-card__bottom">

                            <b class="price">
                                ${money(p.price)}
                            </b>

                            <div class="product-card__actions">

                                <button
                                    class="icon-btn is-favorite"
                                    data-favorite="${p.id}"
                                >
                                    ♥
                                </button>

                                <button
                                    class="btn"
                                    data-add="${p.id}"
                                    style="padding:8px 12px"
                                >
                                    Añadir
                                </button>

                            </div>

                        </div>

                    </div>

                </article>

            `).join('')}

        </div>

    `;

}


/* ==========================================
   10. BUSCADOR DE PRODUCTOS
========================================== */

function searchProducts() {

    const input = document.getElementById('searchInput');

    if (!input) return;

    const q = input.value.trim().toLowerCase();

    document.querySelectorAll('[data-product-card]').forEach(card => {

        const name = card.dataset.name.toLowerCase();

        card.style.display = name.includes(q) ? '' : 'none';

    });

}


/* ==========================================
   11. FILTROS DE PRODUCTOS
========================================== */

function filterProducts(filter) {

    document.querySelectorAll('[data-filter]').forEach(btn => {

        btn.classList.toggle(
            'active',
            btn.dataset.filter === filter
        );

    });

    document.querySelectorAll('[data-product-card]').forEach(card => {

        const product = PRODUCTS.find(
            p => p.name.toLowerCase() === card.dataset.name.toLowerCase()
        );

        const visible = filter === 'all' ||
            (product && product.category === filter);

        card.style.display = visible ? '' : 'none';

    });

}


/* ==========================================
   12. REGISTRO DE USUARIOS
========================================== */

function registerUser(event) {

    event.preventDefault();

    const user = {

        name: document.getElementById('fullName').value,

        email: document.getElementById('registerEmail').value,

        password: document.getElementById('registerPassword').value

    };

    // Guardar usuario de demostración.
    localStorage.setItem(
        'suriDemoUser',
        JSON.stringify(user)
    );

    const message = document.getElementById('registerMessage');

    message.hidden = false;

    message.textContent = 'Cuenta de demostración creada. Ya puedes iniciar sesión.';

    event.target.reset();

}


/* ==========================================
   13. INICIO DE SESIÓN
========================================== */

function loginUser(event) {

    event.preventDefault();

    const saved = JSON.parse(
        localStorage.getItem('suriDemoUser') || 'null'
    );

    const email = document.getElementById('loginEmail').value;

    const password = document.getElementById('loginPassword').value;

    const message = document.getElementById('loginMessage');

    message.hidden = false;

    if (
        saved &&
        saved.email === email &&
        saved.password === password
    ) {

        message.textContent =
            '¡Bienvenido/a! Has iniciado sesión en esta demostración.';

    } else {

        message.textContent =
            'No encontramos esa cuenta. Regístrate primero o revisa tus datos.';

    }

}


/* ==========================================
   14. INICIALIZAR LA PÁGINA
========================================== */

document.addEventListener('DOMContentLoaded', () => {

    // Actualizar información inicial.
    updateCount();

    paintFavoriteButtons();

    renderCart();

    renderFavorites();


    // BUSCADOR.
    const search = document.getElementById('searchForm');

    if (search) {

        search.addEventListener('submit', event => {

            event.preventDefault();

            searchProducts();

        });

    }


    // FILTROS.
    document.querySelectorAll('[data-filter]').forEach(btn => {

        btn.addEventListener('click', () => {

            filterProducts(btn.dataset.filter);

        });

    });


    // REGISTRO.
    const register = document.getElementById('registerForm');

    if (register) {

        register.addEventListener('submit', registerUser);

    }


    // INICIO DE SESIÓN.
    const login = document.getElementById('loginForm');

    if (login) {

        login.addEventListener('submit', loginUser);

    }


    // EVENTOS DE PRODUCTOS.
    // Se utiliza delegación para que también funcionen
    // los botones creados dinámicamente en favoritos.

    document.addEventListener('click', event => {

        const addButton = event.target.closest('[data-add]');

        const favoriteButton = event.target.closest('[data-favorite]');


        if (addButton) {

            addToCart(addButton.dataset.add);

        }


        if (favoriteButton) {

            toggleFavorite(favoriteButton.dataset.favorite);

        }

    });

});