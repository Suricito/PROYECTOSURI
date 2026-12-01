/* ==========================================
   SURI'S ORDERNOW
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
        image: 'https://delivery.labirrabar.cl/pedir/categoria/burgers/ZwK58xf4NtnadtvKm/p/tCvs297QkvB76dLek/cheeseburger-doble'
    },

    {
        id: 'p3',
        name: 'Papas crocantes',
        description: 'Papas doradas con el toque de la casa.',
        price: 15,
        category: 'acompanamiento',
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
        category: 'pizza',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80'
    },

    {
        id: 'p6',
        name: 'Pollo crispy',
        description: 'Pollo crujiente con acompañamiento.',
        price: 34,
        category: 'pollo',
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
        category: 'postre',
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80'
    }

];


/* ==========================================
   2. FUNCIONES PARA LOCALSTORAGE
========================================== */

// Leer información guardada.

function read(key) {

    try {

        const data = JSON.parse(
            localStorage.getItem(key) || '[]'
        );

        return Array.isArray(data) ? data : [];

    } catch (error) {

        console.error('Error al leer los datos:', error);

        return [];

    }

}


// Guardar información.

function save(key, value) {

    try {

        localStorage.setItem(
            key,
            JSON.stringify(value)
        );

    } catch (error) {

        console.error('Error al guardar los datos:', error);

        toast('No se pudieron guardar los cambios');

    }

}


// Formato de precios.

function money(number) {

    return `Bs ${Number(number).toFixed(2)}`;

}


/* ==========================================
   3. NOTIFICACIONES
========================================== */

function toast(message) {

    let notification = document.getElementById('toast');

    if (!notification) {

        notification = document.createElement('div');

        notification.id = 'toast';

        notification.className = 'toast';

        document.body.appendChild(notification);

    }

    notification.textContent = message;

    notification.classList.add('show');

    clearTimeout(notification.timer);

    notification.timer = setTimeout(() => {

        notification.classList.remove('show');

    }, 2500);

}


/* ==========================================
   4. ACTUALIZAR CONTADOR DEL CARRITO
========================================== */

function updateCount() {

    const cart = read('suriCart');

    const count = cart.reduce((sum, item) => {

        return sum + (Number(item.qty) || 0);

    }, 0);

    document.querySelectorAll('#cartCount').forEach(element => {

        element.textContent = count;

    });

}


/* ==========================================
   5. AGREGAR PRODUCTOS AL CARRITO
========================================== */

function addToCart(id) {

    const product = PRODUCTS.find(item => item.id === id);

    if (!product) {

        toast('No se encontró el producto');

        return;

    }

    let cart = read('suriCart');

    const existing = cart.find(item => item.id === id);

    if (existing) {

        existing.qty = (Number(existing.qty) || 0) + 1;

    } else {

        cart.push({

            id: product.id,

            name: product.name,

            price: product.price,

            image: product.image,

            qty: 1

        });

    }

    save('suriCart', cart);

    updateCount();

    renderCart();

    toast('Producto agregado al carrito');

}


/* ==========================================
   6. CAMBIAR CANTIDAD DEL CARRITO
========================================== */

function changeQuantity(id, amount) {

    let cart = read('suriCart');

    const product = cart.find(item => item.id === id);

    if (!product) return;

    product.qty = (Number(product.qty) || 0) + amount;

    if (product.qty <= 0) {

        cart = cart.filter(item => item.id !== id);

    }

    save('suriCart', cart);

    updateCount();

    renderCart();

}


/* ==========================================
   7. ELIMINAR PRODUCTOS DEL CARRITO
========================================== */

function removeFromCart(id) {

    let cart = read('suriCart');

    cart = cart.filter(item => item.id !== id);

    save('suriCart', cart);

    updateCount();

    renderCart();

    toast('Producto eliminado del carrito');

}


/* ==========================================
   8. VACIAR CARRITO
========================================== */

function clearCart() {

    save('suriCart', []);

    updateCount();

    renderCart();

    toast('Carrito vaciado');

}


/* ==========================================
   9. MOSTRAR CARRITO
========================================== */

function renderCart() {

    const container = document.getElementById('cartPage');

    if (!container) return;

    const cart = read('suriCart');

    if (cart.length === 0) {

        container.innerHTML = `
            <div class="empty-state">
                <h2>Tu carrito está vacío</h2>
                <p>Agrega algunos productos para comenzar tu pedido.</p>
                <a href="menu.html" class="btn">
                    Ver menú
                </a>
            </div>
        `;

        return;

    }

    let subtotal = 0;

    let html = '';

    cart.forEach(item => {

        const quantity = Number(item.qty) || 0;

        const price = Number(item.price) || 0;

        const total = price * quantity;

        subtotal += total;

        html += `
            <div class="cart-item">

                <img
                    src="${item.image || ''}"
                    alt="${item.name}"
                >

                <div class="cart-item__info">

                    <h3>${item.name}</h3>

                    <p>${money(price)}</p>

                    <div class="cart-item__quantity">

                        <button
                            type="button"
                            data-cart-minus="${item.id}"
                        >
                            -
                        </button>

                        <span>${quantity}</span>

                        <button
                            type="button"
                            data-cart-plus="${item.id}"
                        >
                            +
                        </button>

                    </div>

                </div>

                <div class="cart-item__actions">

                    <strong>${money(total)}</strong>

                    <button
                        type="button"
                        data-cart-remove="${item.id}"
                    >
                        Eliminar
                    </button>

                </div>

            </div>
        `;

    });

    html += `

        <div class="cart-summary">

            <h3>Resumen de tu pedido</h3>

            <p>
                Subtotal:
                <strong>${money(subtotal)}</strong>
            </p>

            <p>
                Total:
                <strong>${money(subtotal)}</strong>
            </p>

            <button
                type="button"
                class="btn"
                id="checkoutButton"
            >
                Finalizar pedido
            </button>

            <button
                type="button"
                class="btn"
                id="clearCartButton"
            >
                Vaciar carrito
            </button>

        </div>

    `;

    container.innerHTML = html;

}


/* ==========================================
   10. AGREGAR Y QUITAR FAVORITOS
========================================== */

function toggleFavorite(id) {

    const product = PRODUCTS.find(item => item.id === id);

    if (!product) {

        toast('No se encontró el producto');

        return;

    }

    let favorites = read('suriFavorites');

    const exists = favorites.includes(id);

    if (exists) {

        favorites = favorites.filter(item => item !== id);

        toast('Producto eliminado de favoritos');

    } else {

        favorites.push(id);

        toast('Producto agregado a favoritos');

    }

    save('suriFavorites', favorites);

    paintFavoriteButtons();

    renderFavorites();

}


/* ==========================================
   11. ACTUALIZAR BOTONES DE FAVORITOS
========================================== */

function paintFavoriteButtons() {

    const favorites = read('suriFavorites');

    document.querySelectorAll('[data-favorite]').forEach(button => {

        const id = button.dataset.favorite;

        const active = favorites.includes(id);

        button.classList.toggle('active', active);

        button.setAttribute(
            'aria-pressed',
            String(active)
        );

        const icon = button.querySelector('span');

        if (icon) {

            icon.textContent = active ? '♥' : '♡';

        } else {

            button.textContent = active ? '♥' : '♡';

        }

    });

}


/* ==========================================
   12. MOSTRAR FAVORITOS
========================================== */

function renderFavorites() {

    const container = document.getElementById('favoritesPage');

    if (!container) return;

    const favorites = read('suriFavorites');

    const products = PRODUCTS.filter(product => {

        return favorites.includes(product.id);

    });

    if (products.length === 0) {

        container.innerHTML = `
            <div class="empty-state">

                <h2>No tienes favoritos todavía</h2>

                <p>
                    Guarda tus productos preferidos
                    para encontrarlos fácilmente.
                </p>

                <a href="menu.html" class="btn">
                    Explorar menú
                </a>

            </div>
        `;

        return;

    }

    container.innerHTML = products.map(product => `

        <article class="product-card" data-product-card data-name="${product.name}" data-category="${product.category}">

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <div class="product-card__content">

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <strong class="price">
                    ${money(product.price)}
                </strong>

                <div class="product-card__actions">

                    <button
                        type="button"
                        class="btn"
                        data-add="${product.id}"
                    >
                        Agregar al carrito
                    </button>

                    <button
                        type="button"
                        class="icon-btn active"
                        data-favorite="${product.id}"
                        aria-pressed="true"
                    >
                        ♥
                    </button>

                </div>

            </div>

        </article>

    `).join('');

    paintFavoriteButtons();

}


/* ==========================================
   13. BUSCAR PRODUCTOS
========================================== */

function searchProducts(search) {

    const cards = document.querySelectorAll('[data-product-card]');

    const value = search.toLowerCase().trim();

    cards.forEach(card => {

        const name = (
            card.dataset.name ||
            card.textContent
        ).toLowerCase();

        card.style.display = name.includes(value) ? '' : 'none';

    });

}


/* ==========================================
   14. FILTRAR PRODUCTOS
========================================== */

function filterProducts(category) {

    const cards = document.querySelectorAll('[data-product-card]');

    cards.forEach(card => {

        const productCategory = (
            card.dataset.category || ''
        ).toLowerCase();

        const selected = category.toLowerCase();

        const show =
            selected === 'all' ||
            selected === 'todos' ||
            productCategory === selected;

        card.style.display = show ? '' : 'none';

    });

}


/* ==========================================
   15. REGISTRAR USUARIO
========================================== */

function registerUser(event) {

    if (event) event.preventDefault();

    const name = document.getElementById('fullName')?.value.trim();

    const email = document.getElementById('registerEmail')?.value.trim().toLowerCase();

    const password = document.getElementById('registerPassword')?.value;

    const message = document.getElementById('registerMessage');

    if (!name || !email || !password) {

        if (message) message.textContent = 'Completa todos los campos';

        return;

    }

    let users = read('suriUsers');

    const exists = users.some(user => user.email === email);

    if (exists) {

        if (message) message.textContent = 'Este correo ya está registrado';

        return;

    }

    users.push({

        name: name,

        email: email,

        password: password

    });

    save('suriUsers', users);

    if (message) {

        message.textContent = 'Registro exitoso. Ya puedes iniciar sesión.';

    }

    document.getElementById('registerForm')?.reset();

}


/* ==========================================
   16. INICIAR SESIÓN
========================================== */

function loginUser(event) {

    if (event) event.preventDefault();

    const email = document.getElementById('loginEmail')?.value.trim().toLowerCase();

    const password = document.getElementById('loginPassword')?.value;

    const message = document.getElementById('loginMessage');

    if (!email || !password) {

        if (message) message.textContent = 'Completa todos los campos';

        return;

    }

    const users = read('suriUsers');

    const user = users.find(item => {

        return item.email === email && item.password === password;

    });

    if (!user) {

        if (message) message.textContent = 'Correo o contraseña incorrectos';

        return;

    }

    save('suriSession', [user]);

    if (message) message.textContent = 'Inicio de sesión exitoso';

    window.location.href = 'index.html';

}


/* ==========================================
   17. CERRAR SESIÓN
========================================== */

function logoutUser() {

    localStorage.removeItem('suriSession');

    toast('Sesión cerrada');

    setTimeout(() => {

        window.location.href = 'index.html';

    }, 800);

}


/* ==========================================
   18. FINALIZAR PEDIDO
========================================== */

function checkout() {

    const cart = read('suriCart');

    if (cart.length === 0) {

        toast('Tu carrito está vacío');

        return;

    }

    const session = read('suriSession');

    if (session.length === 0) {

        toast('Inicia sesión para continuar');

        setTimeout(() => {

            window.location.href = 'login.html';

        }, 1000);

        return;

    }

    toast('Tu pedido está listo para continuar');

}


/* ==========================================
   19. EVENTOS PRINCIPALES
========================================== */

document.addEventListener('click', function(event) {

    // Agregar al carrito.

    const addButton = event.target.closest('[data-add]');

    if (addButton) {

        event.preventDefault();

        addToCart(addButton.dataset.add);

        return;

    }


    // Agregar o quitar favoritos.

    const favoriteButton = event.target.closest('[data-favorite]');

    if (favoriteButton) {

        event.preventDefault();

        toggleFavorite(favoriteButton.dataset.favorite);

        return;

    }


    // Aumentar cantidad.

    const plusButton = event.target.closest('[data-cart-plus]');

    if (plusButton) {

        changeQuantity(plusButton.dataset.cartPlus, 1);

        return;

    }


    // Disminuir cantidad.

    const minusButton = event.target.closest('[data-cart-minus]');

    if (minusButton) {

        changeQuantity(minusButton.dataset.cartMinus, -1);

        return;

    }


    // Eliminar producto.

    const removeButton = event.target.closest('[data-cart-remove]');

    if (removeButton) {

        removeFromCart(removeButton.dataset.cartRemove);

        return;

    }


    // Vaciar carrito.

    if (event.target.closest('#clearCartButton')) {

        clearCart();

        return;

    }


    // Finalizar pedido.

    if (event.target.closest('#checkoutButton')) {

        checkout();

    }

});


/* ==========================================
   20. EVENTOS DE BÚSQUEDA
========================================== */

document.addEventListener('DOMContentLoaded', function() {

    const searchForm = document.getElementById('searchForm');

    const searchInput = document.getElementById('searchInput');

    if (searchForm && searchInput) {

        searchForm.addEventListener('submit', function(event) {

            event.preventDefault();

            searchProducts(searchInput.value);

        });

        searchInput.addEventListener('input', function() {

            searchProducts(searchInput.value);

        });

    }


    /* ======================================
       FILTROS DE CATEGORÍAS
    ====================================== */

    document.querySelectorAll('[data-filter]').forEach(button => {

        button.addEventListener('click', function() {

            const category = button.dataset.filter;

            filterProducts(category);

            document.querySelectorAll('[data-filter]').forEach(item => {

                item.classList.remove('active');

            });

            button.classList.add('active');

        });

    });


    /* ======================================
       FORMULARIO DE REGISTRO
    ====================================== */

    const registerForm = document.getElementById('registerForm');

    if (registerForm) {

        registerForm.addEventListener('submit', registerUser);

    }


    /* ======================================
       FORMULARIO DE INICIO DE SESIÓN
    ====================================== */

    const loginForm = document.getElementById('loginForm');

    if (loginForm) {

        loginForm.addEventListener('submit', loginUser);

    }


    /* ======================================
       ACTUALIZAR INFORMACIÓN DE LA TIENDA
    ====================================== */

    updateCount();

    paintFavoriteButtons();

    renderCart();

    renderFavorites();

});