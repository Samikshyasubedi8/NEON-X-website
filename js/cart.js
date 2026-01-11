
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    if (product.stock <= 0) {
        alert("Sorry, this item is out of stock!");
        return;
    }

    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        if (cartItem.quantity < product.stock) {
            cartItem.quantity += 1;
        } else {
            alert("Maximum stock limit reached.");
            return;
        }
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    renderCart();
    
    // Open cart sidebar
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    if (cartSidebar && cartOverlay) {
        cartSidebar.classList.remove('translate-x-full');
        cartOverlay.classList.remove('hidden');
        setTimeout(() => cartOverlay.classList.add('opacity-100'), 10);
    }
}

function updateQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    const product = products.find(p => p.id === productId);
    
    if (item) {
        const newQty = item.quantity + delta;
        if (newQty > 0 && newQty <= product.stock) {
            item.quantity = newQty;
        } else if (newQty <= 0) {
            removeFromCart(productId);
            return;
        } else {
            alert("No more items in stock.");
        }
    }
    saveCart();
    renderCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function renderCart() {
    const cartList = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    if (cartCount) cartCount.textContent = totalItems;

    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    
    if (cartList) {
        if (cart.length === 0) {
            cartList.innerHTML = `<p class="text-center text-gray-500 py-10">Your cart is empty.</p>`;
            if (checkoutBtn) {
                checkoutBtn.classList.add('opacity-50', 'pointer-events-none');
                checkoutBtn.textContent = "Cart is Empty";
            }
        } else {
            if (checkoutBtn) {
                checkoutBtn.classList.remove('opacity-50', 'pointer-events-none');
                checkoutBtn.textContent = "Proceed to Checkout";
            }
            cartList.innerHTML = cart.map(item => `
                <div class="flex items-center space-x-4 glass border border-white/5 p-4 rounded-2xl animate-fade-in">
                    <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-xl object-cover border border-white/10">
                    <div class="flex-1">
                        <h4 class="font-bold text-sm">${item.name}</h4>
                        <p class="text-cyan-400 text-sm font-bold">Rs. ${item.price.toLocaleString()}</p>
                        <div class="flex items-center space-x-3 mt-2">
                            <button onclick="updateQuantity(${item.id}, -1)" class="w-6 h-6 flex items-center justify-center bg-white/5 rounded-full hover:bg-white/10 transition-colors">-</button>
                            <span class="text-xs font-mono">${item.quantity}</span>
                            <button onclick="updateQuantity(${item.id}, 1)" class="w-6 h-6 flex items-center justify-center bg-white/5 rounded-full hover:bg-white/10 transition-colors">+</button>
                        </div>
                    </div>
                    <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:text-red-400 p-2">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                    </button>
                </div>
            `).join('');
        }
    }

    if (cartSubtotal) cartSubtotal.textContent = `Rs. ${subtotal.toLocaleString()}`;
    
    // Handle Summary UI on checkout page
    const checkoutSummary = document.getElementById('checkoutSummary');
    if (checkoutSummary) {
        checkoutSummary.innerHTML = cart.map(item => `
            <div class="flex justify-between items-center text-sm py-2 border-b border-white/5 last:border-0">
                <span class="text-gray-400">${item.name} <span class="text-xs text-cyan-500 ml-1">x${item.quantity}</span></span>
                <span class="font-mono">Rs. ${(item.price * item.quantity).toLocaleString()}</span>
            </div>
        `).join('');
        
        const subVal = document.getElementById('subtotalVal');
        const taxVal = document.getElementById('taxVal');
        const totalVal = document.getElementById('totalVal');
        
        // Calculate 13% Tax
        const tax = Math.round(subtotal * 0.13); 
        const total = subtotal + tax;
        
        if (subVal) subVal.textContent = `Rs. ${subtotal.toLocaleString()}`;
        if (taxVal) taxVal.textContent = `Rs. ${tax.toLocaleString()}`;
        if (totalVal) totalVal.textContent = `Rs. ${total.toLocaleString()}`;
    }
}

// Initial render
document.addEventListener('DOMContentLoaded', renderCart);
