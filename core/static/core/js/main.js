document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('product-grid')) {
        loadProducts();
    }
    if (document.getElementById('product-detail-container')) {
        loadProductDetail(productId);
    }
});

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
    if (products.length === 0) {
        grid.innerHTML = '<p class="col-span-full text-center text-gray-500">Nenhum produto cadastrado ainda.</p>';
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

function addToCart(productId) {
    let count = parseInt(document.getElementById('cart-count').innerText);
    document.getElementById('cart-count').innerText = count + 1;
    alert('Produto adicionado ao carrinho!');
}
