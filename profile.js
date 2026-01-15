// Profile Page JavaScript
let savedAddresses = JSON.parse(localStorage.getItem('addresses')) || [];

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    if (!isLoggedIn()) {
        showNotification('Please login to view your profile');
        setTimeout(() => window.location.href = 'login.html', 2000);
        return;
    }
    
    loadUserInfo();
    loadOrders();
    loadAddresses();
    loadWishlist();
    initializeProfileNavigation();
    initializeAddressForm();
    initializeSettingsForm();
});

function loadUserInfo() {
    const user = getCurrentUser();
    if (user) {
        document.getElementById('user-name').textContent = user.name || 'User';
        document.getElementById('user-email').textContent = user.email || '';
        document.getElementById('settings-name').value = user.name || '';
        document.getElementById('settings-email').value = user.email || '';
    }
}

function loadOrders() {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const ordersList = document.getElementById('orders-list');
    
    if (orders.length === 0) {
        ordersList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📦</div>
                <h3>No orders yet</h3>
                <p>Start shopping to see your orders here!</p>
                <a href="index.html" class="continue-shopping-btn">Start Shopping</a>
            </div>
        `;
        return;
    }
    
    ordersList.innerHTML = orders.reverse().map(order => `
        <div class="order-card">
            <div class="order-header">
                <div>
                    <strong>Order #${order.orderNumber}</strong>
                    <p class="order-date">${new Date(order.date).toLocaleDateString()}</p>
                </div>
                <div class="order-status">Delivered</div>
            </div>
            <div class="order-items">
                ${order.items.map(item => `
                    <div class="order-item">
                        <span>${item.name} x ${item.quantity}</span>
                        <span>${formatPrice(item.price * item.quantity)}</span>
                    </div>
                `).join('')}
            </div>
            <div class="order-footer">
                <strong>Total: ${formatPrice(order.total)}</strong>
                <button class="reorder-btn" onclick="reorder('${order.orderNumber}')">Reorder</button>
            </div>
        </div>
    `).join('');
}

function loadAddresses() {
    const addressesList = document.getElementById('addresses-list');
    
    if (savedAddresses.length === 0) {
        addressesList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📍</div>
                <h3>No saved addresses</h3>
                <p>Add an address for faster checkout</p>
            </div>
        `;
        return;
    }
    
    addressesList.innerHTML = savedAddresses.map((addr, index) => `
        <div class="address-card">
            <div class="address-header">
                <strong>${addr.label}</strong>
                <div class="address-actions">
                    <button class="edit-btn" onclick="editAddress(${index})">Edit</button>
                    <button class="delete-btn" onclick="deleteAddress(${index})">Delete</button>
                </div>
            </div>
            <p>${addr.address}</p>
            <p>${addr.city}, ${addr.state} ${addr.zip}</p>
        </div>
    `).join('');
}

function loadWishlist() {
    const wishlistGrid = document.getElementById('wishlist-grid');
    
    if (wishlist.length === 0) {
        wishlistGrid.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">❤️</div>
                <h3>Your wishlist is empty</h3>
                <p>Add products you love to your wishlist</p>
                <a href="index.html" class="continue-shopping-btn">Browse Products</a>
            </div>
        `;
        return;
    }
    
    wishlistGrid.innerHTML = wishlist.map(item => `
        <div class="wishlist-item">
            <div class="product-image"></div>
            <h3>${item.name}</h3>
            <p class="price">${formatPrice(item.price)}</p>
            <div class="rating">${generateStarRating(item.rating)}</div>
            <button class="add-to-cart" onclick="addToCartFromWishlist(${item.id})">Add to Cart</button>
            <button class="remove-wishlist-btn" onclick="removeFromWishlistUI(${item.id})">Remove</button>
        </div>
    `).join('');
}

function initializeProfileNavigation() {
    const navItems = document.querySelectorAll('.profile-nav-item:not(.logout-btn)');
    const sections = document.querySelectorAll('.profile-section');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionName = this.dataset.section;
            
            navItems.forEach(nav => nav.classList.remove('active'));
            sections.forEach(sec => sec.classList.remove('active'));
            
            this.classList.add('active');
            document.getElementById(`${sectionName}-section`).classList.add('active');
        });
    });
}

function initializeAddressForm() {
    const form = document.getElementById('new-address-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const newAddress = {
            label: document.getElementById('address-label').value,
            address: document.getElementById('address-full').value,
            city: document.getElementById('address-city').value,
            state: document.getElementById('address-state').value,
            zip: document.getElementById('address-zip').value
        };
        
        savedAddresses.push(newAddress);
        localStorage.setItem('addresses', JSON.stringify(savedAddresses));
        
        showNotification('Address added successfully!');
        hideAddAddressForm();
        loadAddresses();
        form.reset();
    });
}

function initializeSettingsForm() {
    const form = document.getElementById('settings-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const newPassword = document.getElementById('new-password').value;
        const confirmPassword = document.getElementById('confirm-new-password').value;
        
        if (newPassword && newPassword !== confirmPassword) {
            showNotification('Passwords do not match!');
            return;
        }
        
        const user = getCurrentUser();
        user.name = document.getElementById('settings-name').value;
        user.email = document.getElementById('settings-email').value;
        
        localStorage.setItem('currentUser', JSON.stringify(user));
        showNotification('Settings updated successfully!');
        loadUserInfo();
    });
}

function showAddAddressForm() {
    document.getElementById('add-address-form').style.display = 'block';
}

function hideAddAddressForm() {
    document.getElementById('add-address-form').style.display = 'none';
}

function deleteAddress(index) {
    if (confirm('Are you sure you want to delete this address?')) {
        savedAddresses.splice(index, 1);
        localStorage.setItem('addresses', JSON.stringify(savedAddresses));
        showNotification('Address deleted');
        loadAddresses();
    }
}

function editAddress(index) {
    showNotification('Edit functionality coming soon!');
}

function reorder(orderNumber) {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const order = orders.find(o => o.orderNumber === orderNumber);
    
    if (order) {
        order.items.forEach(item => addToCart(item));
        showNotification('Items added to cart!');
    }
}

function addToCartFromWishlist(productId) {
    const item = wishlist.find(i => i.id === productId);
    if (item) {
        addToCart(item);
        showNotification(`${item.name} added to cart!`);
    }
}

function removeFromWishlistUI(productId) {
    removeFromWishlist(productId);
    loadWishlist();
}
