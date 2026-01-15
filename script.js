// Shopping Cart State
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Product Data
const products = [
    { id: 1, name: 'Wireless Headphones', price: 99.99, rating: 5, category: 'Electronics', image: 'wirelessheadphones.jpg' },
    { id: 2, name: 'Smart Watch', price: 199.99, rating: 4, category: 'Electronics', image: '' },
    { id: 3, name: 'Laptop Backpack', price: 49.99, rating: 5, category: 'Fashion', image: '' },
    { id: 4, name: 'Bluetooth Speaker', price: 79.99, rating: 4, category: 'Electronics', image: '' }
];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    attachEventListeners();
    loadCartFromStorage();
});

// Attach event listeners to all buttons
function attachEventListeners() {
    // Add to cart buttons
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach((button, index) => {
        button.addEventListener('click', function() {
            addToCart(products[index]);
        });
    });

    // CTA button
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            window.location.href = 'products.html';
        });
    }

    // Promo buttons
    const promoButtons = document.querySelectorAll('.promo-button');
    promoButtons.forEach(button => {
        button.addEventListener('click', function() {
            const promoText = this.parentElement.querySelector('h3').textContent;
            showNotification(`Redirecting to ${promoText}...`);
        });
    });

    // Category cards
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.querySelector('h3').textContent;
            showNotification(`Browsing ${category} category...`);
            // In a real app, this would filter products by category
        });
    });
}

// Add product to cart
function addToCart(product) {
    // Check if product already exists in cart
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
        showNotification(`${product.name} quantity updated in cart!`);
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
        showNotification(`${product.name} added to cart!`);
    }
    
    saveCartToStorage();
    updateCartCount();
}

// Remove product from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartCount();
    showNotification('Item removed from cart');
}

// Update product quantity in cart
function updateQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = newQuantity;
            saveCartToStorage();
            updateCartCount();
        }
    }
}

// Calculate cart total
function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Get cart item count
function getCartItemCount() {
    return cart.reduce((count, item) => count + item.quantity, 0);
}

// Update cart count display
function updateCartCount() {
    const cartCount = getCartItemCount();
    const cartLink = document.querySelector('.main-nav a[href="cart.html"]');
    
    if (cartLink) {
        // Remove existing badge if any
        const existingBadge = cartLink.querySelector('.cart-badge');
        if (existingBadge) {
            existingBadge.remove();
        }
        
        // Add new badge if cart has items
        if (cartCount > 0) {
            const badge = document.createElement('span');
            badge.className = 'cart-badge';
            badge.textContent = cartCount;
            cartLink.appendChild(badge);
        }
    }
}

// Save cart to localStorage
function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

// Clear entire cart
function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        saveCartToStorage();
        updateCartCount();
        showNotification('Cart cleared');
    }
}

// Show notification
function showNotification(message) {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Hide and remove notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Search functionality
function searchProducts(query) {
    query = query.toLowerCase();
    return products.filter(product => 
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );
}

// Filter products by category
function filterByCategory(category) {
    if (category === 'all') {
        return products;
    }
    return products.filter(product => product.category === category);
}

// Sort products
function sortProducts(productsArray, sortBy) {
    const sorted = [...productsArray];
    
    switch(sortBy) {
        case 'price-low':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-high':
            return sorted.sort((a, b) => b.price - a.price);
        case 'rating':
            return sorted.sort((a, b) => b.rating - a.rating);
        case 'name-az':
            return sorted.sort((a, b) => a.name.localeCompare(b.name));
        case 'name-za':
            return sorted.sort((a, b) => b.name.localeCompare(a.name));
        default:
            return sorted;
    }
}

// Format price
function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

// Generate star rating HTML
function generateStarRating(rating) {
    const fullStars = '★'.repeat(rating);
    const emptyStars = '☆'.repeat(5 - rating);
    return fullStars + emptyStars;
}

// Mobile menu toggle (for future use)
function toggleMobileMenu() {
    const nav = document.querySelector('.main-nav');
    nav.classList.toggle('mobile-open');
}

// Smooth scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Export cart data (for debugging)
function exportCart() {
    console.log('Current Cart:', cart);
    console.log('Cart Total:', formatPrice(getCartTotal()));
    console.log('Item Count:', getCartItemCount());
}

// Initialize wishlist (for future use)
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

function addToWishlist(product) {
    if (!wishlist.find(item => item.id === product.id)) {
        wishlist.push(product);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        showNotification(`${product.name} added to wishlist!`);
    } else {
        showNotification(`${product.name} is already in your wishlist`);
    }
}

function removeFromWishlist(productId) {
    wishlist = wishlist.filter(item => item.id !== productId);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    showNotification('Item removed from wishlist');
}

// Console helper for developers
console.log('E-commerce Store JavaScript Loaded');
console.log('Available functions:', {
    cart: 'View cart items',
    addToCart: 'Add product to cart',
    removeFromCart: 'Remove product from cart',
    clearCart: 'Clear entire cart',
    exportCart: 'Export cart data',
    getCartTotal: 'Get cart total',
    searchProducts: 'Search products',
    filterByCategory: 'Filter by category',
    sortProducts: 'Sort products'
});


// ===== CATEGORIES SLIDESHOW =====
let currentSlide = 0;
let categoriesPerView = 4;
let totalCategories = 9;

// Initialize categories slideshow
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('categories-track')) {
        updateCategoriesPerView();
        createDots();
        updateSlidePosition();
        
        // Auto-slide every 5 seconds
        setInterval(() => {
            slideCategories(1);
        }, 5000);
        
        // Update on window resize
        window.addEventListener('resize', () => {
            updateCategoriesPerView();
            updateSlidePosition();
        });
    }
});

function updateCategoriesPerView() {
    const width = window.innerWidth;
    if (width <= 480) {
        categoriesPerView = 1;
    } else if (width <= 768) {
        categoriesPerView = 2;
    } else if (width <= 1024) {
        categoriesPerView = 3;
    } else {
        categoriesPerView = 4;
    }
}

function slideCategories(direction) {
    const maxSlide = Math.ceil(totalCategories / categoriesPerView) - 1;
    
    currentSlide += direction;
    
    // Loop around
    if (currentSlide > maxSlide) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = maxSlide;
    }
    
    updateSlidePosition();
}

function updateSlidePosition() {
    const track = document.getElementById('categories-track');
    const slideWidth = 100 / categoriesPerView;
    const offset = -(currentSlide * 100);
    
    track.style.transform = `translateX(${offset}%)`;
    
    // Update dots
    updateDots();
}

function createDots() {
    const dotsContainer = document.getElementById('category-dots');
    const maxSlide = Math.ceil(totalCategories / categoriesPerView);
    
    dotsContainer.innerHTML = '';
    
    for (let i = 0; i < maxSlide; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot';
        if (i === 0) dot.classList.add('active');
        dot.onclick = () => goToSlide(i);
        dotsContainer.appendChild(dot);
    }
}

function updateDots() {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

function goToSlide(slideIndex) {
    currentSlide = slideIndex;
    updateSlidePosition();
}


// ===== CATEGORY NAVIGATION =====
function navigateToCategory(category) {
    // Store selected category in sessionStorage
    sessionStorage.setItem('selectedCategory', category);
    // Navigate to products page
    window.location.href = 'products.html';
}


// ===== TOUCH/SWIPE SUPPORT FOR CATEGORIES =====
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('DOMContentLoaded', function() {
    const slider = document.querySelector('.categories-slider');
    
    if (slider) {
        slider.addEventListener('touchstart', function(e) {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        slider.addEventListener('touchend', function(e) {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });
    }
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - go to next
            slideCategories(1);
        } else {
            // Swipe right - go to previous
            slideCategories(-1);
        }
    }
}

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    if (document.querySelector('.categories-section')) {
        if (e.key === 'ArrowLeft') {
            slideCategories(-1);
        } else if (e.key === 'ArrowRight') {
            slideCategories(1);
        }
    }
});


// ===== FEATURED PRODUCTS SLIDE-IN ANIMATION =====
document.addEventListener('DOMContentLoaded', function() {
    animateHeroBanner();
    animateFeaturedProducts();
    animateSectionTitles();
    animatePromoCards();
});

function animateHeroBanner() {
    const heroBanner = document.querySelector('.hero-banner');
    if (heroBanner) {
        // Animate immediately on page load
        setTimeout(() => {
            heroBanner.classList.add('fade-in-hero');
        }, 100);
    }
}

function animateSectionTitles() {
    const sectionTitles = document.querySelectorAll('.section-title');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    sectionTitles.forEach(title => {
        observer.observe(title);
    });
}

function animatePromoCards() {
    const promoCards = document.querySelectorAll('.promo-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                const cards = Array.from(document.querySelectorAll('.promo-card'));
                const cardIndex = cards.indexOf(entry.target);
                
                setTimeout(() => {
                    entry.target.classList.add('zoom-in');
                }, cardIndex * 150);
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    promoCards.forEach(card => {
        observer.observe(card);
    });
}

function animateFeaturedProducts() {
    const productCards = document.querySelectorAll('.featured-products .product-card');
    
    if (productCards.length === 0) return;
    
    // Create intersection observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Get the index of the card
                const cards = Array.from(document.querySelectorAll('.featured-products .product-card'));
                const cardIndex = cards.indexOf(entry.target);
                
                // Alternate between left and right
                setTimeout(() => {
                    if (cardIndex % 2 === 0) {
                        entry.target.classList.add('slide-in-left');
                    } else {
                        entry.target.classList.add('slide-in-right');
                    }
                }, cardIndex * 100); // Stagger the animations
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe all product cards
    productCards.forEach(card => {
        observer.observe(card);
    });
}


// ===== ADD FEATURED PRODUCTS TO CART =====
function addFeaturedToCart(id, name, price, image) {
    const product = {
        id: id,
        name: name,
        price: price,
        image: image,
        rating: 5,
        category: 'Featured'
    };
    
    addToCart(product);
}


// ===== VIEW PRODUCT DETAIL =====
function viewProductDetail(productId) {
    // Store product ID and navigate to product detail page
    sessionStorage.setItem('selectedProductId', productId);
    window.location.href = 'product-detail.html';
}


// ===== STICKY CART ICON =====
document.addEventListener('DOMContentLoaded', function() {
    createStickyCartIcon();
    updateStickyCartBadge();
});

function createStickyCartIcon() {
    // Don't add on cart page itself
    if (window.location.pathname.includes('cart.html')) {
        return;
    }
    
    const stickyCart = document.createElement('div');
    stickyCart.className = 'sticky-cart-icon';
    stickyCart.id = 'sticky-cart-icon';
    stickyCart.onclick = toggleMiniCart;
    
    stickyCart.innerHTML = `
        <svg class="cart-icon-svg" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
        </svg>
        <span class="sticky-cart-badge" id="sticky-cart-badge">0</span>
    `;
    
    document.body.appendChild(stickyCart);
    
    // Create mini cart dropdown
    createMiniCartDropdown();
}

function createMiniCartDropdown() {
    const miniCart = document.createElement('div');
    miniCart.className = 'mini-cart-dropdown';
    miniCart.id = 'mini-cart-dropdown';
    
    miniCart.innerHTML = `
        <div class="mini-cart-header">
            <span>Shopping Cart</span>
            <button class="mini-cart-close" onclick="closeMiniCart()">×</button>
        </div>
        <div class="mini-cart-items" id="mini-cart-items">
            <!-- Cart items will be inserted here -->
        </div>
        <div class="mini-cart-footer">
            <div class="mini-cart-total">
                <span class="mini-cart-total-label">Total:</span>
                <span class="mini-cart-total-amount" id="mini-cart-total">$0.00</span>
            </div>
            <div class="mini-cart-actions">
                <button class="mini-cart-btn view-cart-btn" onclick="window.location.href='cart.html'">View Cart</button>
                <button class="mini-cart-btn checkout-btn" onclick="window.location.href='checkout.html'">Checkout</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(miniCart);
    
    // Close mini cart when clicking outside
    document.addEventListener('click', function(e) {
        const miniCartEl = document.getElementById('mini-cart-dropdown');
        const stickyCartEl = document.getElementById('sticky-cart-icon');
        
        if (miniCartEl && stickyCartEl && 
            !miniCartEl.contains(e.target) && 
            !stickyCartEl.contains(e.target)) {
            closeMiniCart();
        }
    });
}

function toggleMiniCart() {
    const miniCart = document.getElementById('mini-cart-dropdown');
    if (miniCart) {
        if (miniCart.classList.contains('show')) {
            closeMiniCart();
        } else {
            openMiniCart();
        }
    }
}

function openMiniCart() {
    const miniCart = document.getElementById('mini-cart-dropdown');
    if (miniCart) {
        renderMiniCart();
        miniCart.classList.add('show');
    }
}

function closeMiniCart() {
    const miniCart = document.getElementById('mini-cart-dropdown');
    if (miniCart) {
        miniCart.classList.remove('show');
    }
}

function renderMiniCart() {
    const itemsContainer = document.getElementById('mini-cart-items');
    const totalElement = document.getElementById('mini-cart-total');
    
    if (!itemsContainer) return;
    
    if (cart.length === 0) {
        itemsContainer.innerHTML = `
            <div class="mini-cart-empty">
                <div class="mini-cart-empty-icon">🛒</div>
                <p>Your cart is empty</p>
            </div>
        `;
        if (totalElement) totalElement.textContent = '$0.00';
        return;
    }
    
    itemsContainer.innerHTML = cart.map(item => `
        <div class="mini-cart-item" onclick="window.location.href='cart.html'">
            ${item.image ? 
                `<img src="images/${item.image}" alt="${item.name}" class="mini-cart-item-image">` :
                `<div class="mini-cart-item-image" style="background: linear-gradient(135deg, #ff1493, #ff69b4); display: flex; align-items: center; justify-content: center; color: white; font-size: 1.5rem;">📦</div>`
            }
            <div class="mini-cart-item-details">
                <div class="mini-cart-item-name">${item.name}</div>
                <div class="mini-cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="mini-cart-item-qty">Qty: ${item.quantity}</div>
            </div>
        </div>
    `).join('');
    
    const total = getCartTotal();
    if (totalElement) {
        totalElement.textContent = formatPrice(total);
    }
}

function updateStickyCartBadge() {
    const badge = document.getElementById('sticky-cart-badge');
    if (badge) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalItems;
        
        // Add bounce animation
        badge.classList.remove('updated');
        void badge.offsetWidth; // Trigger reflow
        badge.classList.add('updated');
        
        // Hide badge if cart is empty
        if (totalItems === 0) {
            badge.style.display = 'none';
        } else {
            badge.style.display = 'flex';
        }
    }
}

// Update the existing updateCartCount function to also update sticky cart
const originalUpdateCartCount = updateCartCount;
updateCartCount = function() {
    if (originalUpdateCartCount) {
        originalUpdateCartCount();
    }
    updateStickyCartBadge();
};
