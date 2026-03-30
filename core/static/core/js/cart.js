// Gerenciamento Global do Carrinho e Produtos

function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountEl = document.getElementById('cart-count');
    if (cartCountEl) {
        cartCountEl.innerText = count;
    }
}

// Inicialização Global
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    
    // Lógica da Home
    if (document.getElementById('product-grid')) {
        loadProducts();
    }
    // Lógica de Detalhes
    if (document.getElementById('product-detail-container')) {
        loadProductDetail(productId);
    }
    // Lógica da Página de Carrinho
    if (document.getElementById('cart-items-body')) {
        renderCartPage();
    }
    // Lógica de Checkout
    if (document.getElementById('checkout-summary')) {
        renderCheckoutSummary();
        document.getElementById('checkout-form').addEventListener('submit', handleCheckout);
    }
});

// --- Lógica de Produtos (API) ---

async function loadProducts() {
    try {
        const response = await fetch('/api/products/');
        const data = await response.json();
        renderProducts(data.results);
    } catch (error) {
        console.error('Erro ao carregar produtos:', error);
    }
}

function renderProducts(products) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    if (products.length === 0) {
        grid.innerHTML = '<p class="col-span-full text-center text-gray-500 py-20">Nenhum produto cadastrado ainda.</p>';
        return;
    }
    grid.innerHTML = products.map(product => `
        <div class="bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden border border-gray-100 flex flex-col">
            <img src="${product.image_url || 'https://via.placeholder.com/300'}" alt="${product.name}" class="w-full h-48 object-cover">
            <div class="p-5 flex-grow flex flex-col">
                <span class="text-xs font-semibold text-blue-600 uppercase tracking-wider">${product.category_name}</span>
                <h3 class="text-lg font-bold text-gray-900 mt-1">${product.name}</h3>
                <p class="text-gray-600 text-sm mt-2 line-clamp-2">${product.description}</p>
                <div class="mt-auto pt-4 flex justify-between items-center">
                    <span class="text-xl font-bold text-gray-900">R$ ${product.price}</span>
                    <a href="/product/${product.id}/" class="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition">Ver Mais</a>
                </div>
            </div>
        </div>
    `).join('');
}

async function loadProductDetail(id) {
    try {
        const response = await fetch(`/api/products/${id}/`);
        const product = await response.json();
        
        const container = document.getElementById('product-detail-container');
        if (!container) return;
        container.innerHTML = `
            <div class="md:flex">
                <div class="md:w-1/2">
                    <img src="${product.image_url || 'https://via.placeholder.com/600'}" class="w-full h-full object-cover">
                </div>
                <div class="p-8 md:w-1/2 flex flex-col justify-center">
                    <span class="text-blue-600 font-bold uppercase tracking-widest text-sm">${product.category_name}</span>
                    <h1 class="text-4xl font-black text-gray-900 mt-2">${product.name}</h1>
                    <p class="text-gray-600 mt-6 leading-relaxed text-lg">${product.description}</p>
                    <div class="mt-8">
                        <span class="text-3xl font-bold text-gray-900">R$ ${product.price}</span>
                        <p class="text-sm text-gray-500 mt-1">Estoque disponível: ${product.stock} unidades</p>
                    </div>
                    <button onclick="addToCart(${product.id})" class="mt-8 w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition shadow-lg shadow-blue-200">
                        Adicionar ao Carrinho
                    </button>
                </div>
            </div>
        `;
    } catch (error) {
        console.error('Erro ao carregar detalhes:', error);
    }
}

// --- Lógica do Carrinho ---

async function addToCart(productId) {
    try {
        const response = await fetch(`/api/products/${productId}/`);
        const product = await response.json();
        
        let cart = getCart();
        const existingItem = cart.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: parseFloat(product.price),
                image_url: product.image_url,
                quantity: 1
            });
        }

        saveCart(cart);
        alert(`${product.name} adicionado ao carrinho!`);
    } catch (error) {
        console.error('Erro ao adicionar ao carrinho:', error);
    }
}

function renderCartPage() {
    const cart = getCart();
    const body = document.getElementById('cart-items-body');
    const totalDisplay = document.getElementById('cart-total-display');

    if (!body) return;

    if (cart.length === 0) {
        body.innerHTML = '<tr><td colspan="5" class="px-6 py-20 text-center text-gray-500">Seu carrinho está vazio.</td></tr>';
        totalDisplay.innerText = 'R$ 0,00';
        return;
    }

    let total = 0;
    body.innerHTML = cart.map(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        return `
            <tr>
                <td class="px-6 py-4">
                    <div class="flex items-center">
                        <img class="h-16 w-16 object-cover rounded-lg" src="${item.image_url || 'https://via.placeholder.com/100'}" alt="">
                        <div class="ml-4">
                            <div class="text-sm font-bold text-gray-900">${item.name}</div>
                        </div>
                    </div>
                </td>
                <td class="px-6 py-4 text-center">
                    <div class="flex items-center justify-center space-x-2">
                        <button onclick="updateQuantity(${item.id}, -1)" class="p-1 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-600">-</button>
                        <span class="text-sm font-medium w-8 text-center">${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)" class="p-1 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-600">+</button>
                    </div>
                </td>
                <td class="px-6 py-4 text-right text-sm text-gray-900">R$ ${item.price.toFixed(2)}</td>
                <td class="px-6 py-4 text-right text-sm font-bold text-gray-900">R$ ${subtotal.toFixed(2)}</td>
                <td class="px-6 py-4 text-center">
                    <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:text-red-700 font-medium text-sm">Remover</button>
                </td>
            </tr>
        `;
    }).join('');

    totalDisplay.innerText = `R$ ${total.toFixed(2)}`;
}

function updateQuantity(id, delta) {
    let cart = getCart();
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
        saveCart(cart);
        renderCartPage();
    }
}

function removeFromCart(id) {
    let cart = getCart();
    cart = cart.filter(i => i.id !== id);
    saveCart(cart);
    renderCartPage();
}

// --- Lógica de Checkout ---

function renderCheckoutSummary() {
    const cart = getCart();
    const summary = document.getElementById('checkout-summary');
    const totalDisplay = document.getElementById('checkout-total');

    if (!summary) return;

    let total = 0;
    summary.innerHTML = cart.map(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        return `
            <div class="flex justify-between items-center text-sm">
                <div class="flex items-center">
                    <span class="font-bold text-gray-900">${item.quantity}x</span>
                    <span class="ml-2 text-gray-600">${item.name}</span>
                </div>
                <span class="font-medium text-gray-900">R$ ${subtotal.toFixed(2)}</span>
            </div>
        `;
    }).join('');

    totalDisplay.innerText = `R$ ${total.toFixed(2)}`;
}

async function handleCheckout(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    const cart = getCart();
    const messageEl = document.getElementById('checkout-message');

    if (cart.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }

    const payload = {
        customer_data: Object.fromEntries(formData.entries()),
        items: cart.map(item => ({
            product_id: item.id,
            quantity: item.quantity
        }))
    };

    try {
        const response = await fetch('/api/checkout/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': formData.get('csrfmiddlewaretoken')
            },
            body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (response.ok) {
            window.location.href = '/success/';
        } else {
            messageEl.innerText = result.error || 'Ocorreu um erro ao processar seu pedido.';
            messageEl.classList.remove('hidden');
            messageEl.classList.add('bg-red-100', 'text-red-700', 'p-4');
        }
    } catch (error) {
        console.error('Erro no checkout:', error);
        alert('Falha na comunicação com o servidor.');
    }
}
