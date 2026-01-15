// Checkout Page JavaScript
let currentStep = 1;
let shippingInfo = {};
let paymentInfo = {};

document.addEventListener('DOMContentLoaded', function() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        setTimeout(() => window.location.href = 'cart.html', 2000);
        return;
    }
    
    renderCheckoutSummary();
    initializePaymentMethods();
});

function renderCheckoutSummary() {
    const itemsList = document.getElementById('checkout-items-list');
    itemsList.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <span>${item.name} x ${item.quantity}</span>
            <span>${formatPrice(item.price * item.quantity)}</span>
        </div>
    `).join('');
    
    const subtotal = getCartTotal();
    const shipping = subtotal > 50 ? 0 : 10;
    const tax = subtotal * 0.1;
    const total = subtotal + shipping + tax;
    
    document.getElementById('checkout-subtotal').textContent = formatPrice(subtotal);
    document.getElementById('checkout-shipping').textContent = shipping === 0 ? 'FREE' : formatPrice(shipping);
    document.getElementById('checkout-tax').textContent = formatPrice(tax);
    document.getElementById('checkout-total').textContent = formatPrice(total);
}

function goToStep(step) {
    // Validate current step before proceeding
    if (step > currentStep) {
        if (currentStep === 1 && !validateShippingForm()) {
            return;
        }
        if (currentStep === 2 && !validatePaymentForm()) {
            return;
        }
    }
    
    // Update step indicators
    document.querySelectorAll('.step').forEach(s => {
        const stepNum = parseInt(s.dataset.step);
        if (stepNum === step) {
            s.classList.add('active');
        } else if (stepNum < step) {
            s.classList.add('completed');
            s.classList.remove('active');
        } else {
            s.classList.remove('active', 'completed');
        }
    });
    
    // Update step content
    document.querySelectorAll('.checkout-step-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(`step-${step}`).classList.add('active');
    
    currentStep = step;
    
    // If going to review step, populate review information
    if (step === 3) {
        populateReview();
    }
}

function validateShippingForm() {
    const form = document.getElementById('shipping-form');
    const inputs = form.querySelectorAll('input[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = 'red';
            isValid = false;
        } else {
            input.style.borderColor = '';
        }
    });
    
    if (!isValid) {
        showNotification('Please fill in all required fields');
        return false;
    }
    
    // Save shipping info
    shippingInfo = {
        firstName: document.getElementById('first-name').value,
        lastName: document.getElementById('last-name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        state: document.getElementById('state').value,
        zip: document.getElementById('zip').value
    };
    
    return true;
}

function validatePaymentForm() {
    const selectedPayment = document.querySelector('input[name="payment"]:checked').value;
    
    if (selectedPayment === 'card') {
        const cardNumber = document.getElementById('card-number').value;
        const expiry = document.getElementById('expiry').value;
        const cvv = document.getElementById('cvv').value;
        
        if (!cardNumber || !expiry || !cvv) {
            showNotification('Please fill in all card details');
            return false;
        }
    }
    
    paymentInfo = {
        method: selectedPayment,
        cardNumber: selectedPayment === 'card' ? document.getElementById('card-number').value : null
    };
    
    return true;
}

function initializePaymentMethods() {
    const paymentRadios = document.querySelectorAll('input[name="payment"]');
    const cardDetails = document.getElementById('card-details');
    
    paymentRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'card') {
                cardDetails.style.display = 'block';
            } else {
                cardDetails.style.display = 'none';
            }
        });
    });
}

function populateReview() {
    // Shipping info
    document.getElementById('review-shipping').innerHTML = `
        <p>${shippingInfo.firstName} ${shippingInfo.lastName}</p>
        <p>${shippingInfo.address}</p>
        <p>${shippingInfo.city}, ${shippingInfo.state} ${shippingInfo.zip}</p>
        <p>Email: ${shippingInfo.email}</p>
        <p>Phone: ${shippingInfo.phone}</p>
    `;
    
    // Payment info
    const paymentMethod = paymentInfo.method === 'card' ? 'Credit/Debit Card' : 
                         paymentInfo.method === 'paypal' ? 'PayPal' : 'Cash on Delivery';
    document.getElementById('review-payment').innerHTML = `
        <p>${paymentMethod}</p>
        ${paymentInfo.cardNumber ? `<p>Card ending in ${paymentInfo.cardNumber.slice(-4)}</p>` : ''}
    `;
    
    // Order items
    document.getElementById('review-items').innerHTML = cart.map(item => `
        <div class="review-item">
            <div>
                <strong>${item.name}</strong>
                <p>Quantity: ${item.quantity}</p>
            </div>
            <div>${formatPrice(item.price * item.quantity)}</div>
        </div>
    `).join('');
}

function placeOrder() {
    // Simulate order placement
    const orderNumber = 'ORD-' + Date.now();
    
    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push({
        orderNumber: orderNumber,
        date: new Date().toISOString(),
        items: cart,
        shipping: shippingInfo,
        payment: paymentInfo,
        total: getCartTotal()
    });
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Clear cart
    cart = [];
    saveCartToStorage();
    
    // Show success message
    showNotification('Order placed successfully!');
    
    // Redirect to confirmation page
    setTimeout(() => {
        window.location.href = `order-confirmation.html?order=${orderNumber}`;
    }, 2000);
}
