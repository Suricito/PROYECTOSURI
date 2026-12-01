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
 
// Leer información guardada.
function read(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key) || '[]');
        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error('Error al leer los datos:', error);
        return [];
    }
}
 
// Guardar información.
function save(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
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
   3. ACTUALIZAR CONTADOR DEL CARRITO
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
   4. AGREGAR PRODUCTOS AL CARRITO
========================================== */
 
function addToCart(id) {
    const product = PRODUCTS.find(item => item.id === id);
 
    if (!product) {
        toast('No se encontró el producto');
        return;
 