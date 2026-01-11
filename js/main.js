
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateAuthUI();
    
    // Cart sidebar controls
    const cartBtn = document.getElementById('cartBtn');
    const closeCart = document.getElementById('closeCart');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');

    cartBtn.onclick = () => {
        cartSidebar.classList.remove('translate-x-full');
        cartOverlay.classList.remove('hidden');
        setTimeout(() => cartOverlay.classList.add('opacity-100'), 10);
    };

    const hideCart = () => {
        cartSidebar.classList.add('translate-x-full');
        cartOverlay.classList.remove('opacity-100');
        setTimeout(() => cartOverlay.classList.add('hidden'), 300);
    };

    closeCart.onclick = hideCart;
    cartOverlay.onclick = hideCart;

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const filtered = products.filter(p => 
                p.name.toLowerCase().includes(term) || 
                p.category.toLowerCase().includes(term)
            );
            renderProducts(filtered);
        });
    }
});

function renderProducts(items = products) {
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    
    grid.innerHTML = items.map(p => `
        <div class="product-card glass border border-white/10 rounded-3xl overflow-hidden group">
            <div class="relative overflow-hidden aspect-square">
                <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
                <div class="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold border border-white/10">
                    ${p.category}
                </div>
            </div>
            <div class="p-6">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="font-bold text-lg">${p.name}</h3>
                    <div class="flex items-center text-yellow-400 text-sm">
                        <svg class="w-4 h-4 fill-current mr-1" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
                        ${p.rating}
                    </div>
                </div>
                <p class="text-gray-400 text-sm mb-6 line-clamp-1">${p.description}</p>
                <div class="flex justify-between items-center">
                    <div>
                        <span class="block text-xs text-gray-500">Price</span>
                        <span class="text-xl font-extrabold text-cyan-400">Rs. ${p.price.toLocaleString()}</span>
                    </div>
                    <button onclick="addToCart(${p.id})" class="bg-white text-black p-3 rounded-2xl hover:bg-cyan-400 transition-colors shadow-lg">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
                    </button>
                </div>
                <div class="mt-4 text-[10px] text-gray-500 uppercase tracking-widest">
                    ${p.stock > 0 ? `<span class="text-green-500">In Stock: ${p.stock}</span>` : '<span class="text-red-500">Out of Stock</span>'}
                </div>
            </div>
        </div>
    `).join('');
}

function updateAuthUI() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const authLinks = document.getElementById('authLinks');
    const userProfile = document.getElementById('userProfile');
    const usernameDisplay = document.getElementById('usernameDisplay');

    if (user) {
        if (authLinks) authLinks.classList.add('hidden');
        if (userProfile) {
            userProfile.classList.remove('hidden');
            userProfile.classList.add('flex');
            usernameDisplay.textContent = user.fullname.split(' ')[0];
        }
    } else {
        if (authLinks) authLinks.classList.remove('hidden');
        if (userProfile) userProfile.classList.add('hidden');
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.reload();
}
