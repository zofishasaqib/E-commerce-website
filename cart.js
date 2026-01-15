// Shopping Cart Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    renderCart();
    updateCartSummary();
    
    // Clear cart button
    document.getElementById('clear-cart-btn').addEventListener('click', clearCart);
    
    // Proceed to checkout
    document.getElementById('proceed-checkout').addEventListener('click', function() {
        if (cart.length === 0) {
            showNotification('Your cart is empty!');
            return;
        }
        window.location.href = 'checkout.html';
    });
    
    // Apply promo code
    document.getElementById('apply-promo-btn').addEventListener('click', applyPromoCode);
});

function renderCart() {
    const container = document.getElementById('cart-items-container');
    const emptyMessage = document.getElementById('empty-cart-message');
    
    if (cart.length === 0) {
        container.innerHTML = '';
        emptyMessage.style.display = 'block';
        return;
    }
    
    emptyMessage.style.display = 'none';
    container.innerHTML = cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
            ${item.image ? 
                `<img src="images/${item.image}" alt="${item.name}" class="cart-item-image">` :
                `<div class="cart-item-image"></div>`
            }
            <div class="cart-item-details">
                <h3 class="cart-item-name">${item.name}</h3>
                <p class="cart-item-meta">
                    ${item.size ? `Size: ${item.size}` : ''} 
                    ${item.color ? `| Color: ${item.color}` : ''}
                </p>
                <p class="cart-item-price">${formatPrice(item.price)}</p>
            </div>
            <div class="cart-item-quantity">
                <button class="qty-btn-small" onclick="updateCartItemQuantity(${item.id}, ${item.quantity - 1})">-</button>
                <span class="qty-display">${item.quantity}</span>
                <button class="qty-btn-small" onclick="updateCartItemQuantity(${item.id}, ${item.quantity + 1})">+</button>
            </div>
            <div class="cart-item-total">
                <p class="item-total-price">${formatPrice(item.price * item.quantity)}</p>
                <button class="remove-item-btn" onclick="removeCartItem(${item.id})">Remove</button>
            </div>
        </div>
    `).join('');
}

function updateCartItemQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeCartItem(productId);
        return;
    }
    
    updateQuantity(productId, newQuantity);
    renderCart();
    updateCartSummary();
}

function removeCartItem(productId) {
    removeFromCart(productId);
    renderCart();
    updateCartSummary();
}

function updateCartSummary() {
    const subtotal = getCartTotal();
    const shipping = subtotal > 50 ? 0 : 10;
    const tax = subtotal * 0.1;
    const total = subtotal + shipping + tax;
    
    document.getElementById('cart-subtotal').textContent = formatPrice(subtotal);
    document.getElementById('cart-shipping').textContent = shipping === 0 ? 'FREE' : formatPrice(shipping);
    document.getElementById('cart-tax').textContent = formatPrice(tax);
    document.getElementById('cart-total').textContent = formatPrice(total);
}

function applyPromoCode() {
    const promoInput = document.getElementById('promo-code-input');
    const code = promoInput.value.trim().toUpperCase();
    
    const validCodes = {
        'SAVE10': 0.10,
        'SAVE20': 0.20,
        'FREESHIP': 'free_shipping'
    };
    
    if (validCodes[code]) {
        if (validCodes[code] === 'free_shipping') {
            showNotification('Free shipping applied!');
        } else {
            showNotification(`${validCodes[code] * 100}% discount applied!`);
        }
        promoInput.value = '';
    } else {
        showNotification('Invalid promo code');
    }
}
