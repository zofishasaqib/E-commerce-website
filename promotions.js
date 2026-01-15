// Promotions Page JavaScript
const promoProducts = [
    { id: 1, name: 'Wireless Headphones', price: 99.99, rating: 5, category: 'Electronics', image: 'wirelessheadphones.jpg' },
    { id: 2, name: 'Smart Watch', price: 199.99, rating: 4, category: 'Electronics', image: 'smartwatch.jpg' },
    { id: 3, name: 'Laptop Backpack', price: 49.99, rating: 5, category: 'Fashion', image: 'laptopbackpack.jpg' },
    { id: 4, name: 'Bluetooth Speaker', price: 79.99, rating: 4, category: 'Electronics', image: 'bluetoothspeaker.jpg' },
    { id: 5, name: 'Running Shoes', price: 129.99, rating: 5, category: 'Sports', image: 'runningshoes.jpg' },
    { id: 6, name: 'Coffee Maker', price: 89.99, rating: 4, category: 'Home', image: 'coffeemaker.jpg' },
    { id: 7, name: 'Yoga Mat', price: 29.99, rating: 5, category: 'Sports', image: 'yogamat.jpg' },
    { id: 8, name: 'Desk Lamp', price: 39.99, rating: 4, category: 'Home', image: 'desklamp.jpg' },
    { id: 9, name: 'Sunglasses', price: 59.99, rating: 5, category: 'Fashion', image: 'sunglasses.jpg' },
    { id: 10, name: 'Water Bottle', price: 24.99, rating: 4, category: 'Sports', image: 'waterbottles.jpg' },
    { id: 11, name: 'Wall Clock', price: 34.99, rating: 5, category: 'Home', image: 'wallclock.jpg' },
    { id: 12, name: 'Wireless Mouse', price: 19.99, rating: 4, category: 'Electronics', image: 'ledmouse.jpg' },
    { id: 13, name: 'Charging Cables', price: 16.99, rating: 5, category: 'Electronics', image: 'chargingcables.jpg' },
    // New Categories
    { id: 28, name: 'Diamond Necklace', price: 299.99, rating: 5, category: 'Jewellery', image: 'diamond.jpg' },
    { id: 14, name: 'Gold Earrings', price: 149.99, rating: 5, category: 'Jewellery', image: 'gold.jpg' },
    { id: 15, name: 'Silver Bracelet', price: 79.99, rating: 4, category: 'Jewellery', image: 'silver.jpg' },
    { id: 16, name: 'Face Serum', price: 45.99, rating: 5, category: 'Skincare', image: 'faceserum.jpg' },
    { id: 17, name: 'Moisturizer Cream', price: 34.99, rating: 4, category: 'Skincare', image: 'moisturizer.jpg' },
    { id: 18, name: 'Sunscreen SPF 50', price: 24.99, rating: 5, category: 'Skincare', image: 'sunscreen.jpg' },
    { id: 19, name: 'Leather Boots', price: 159.99, rating: 5, category: 'Shoes', image: 'leather.jpg' },
    { id: 20, name: 'Sneakers', price: 89.99, rating: 4, category: 'Shoes', image: 'sneakers.jpg' },
    { id: 21, name: 'Formal Shoes', price: 119.99, rating: 5, category: 'Shoes', image: 'formal.jpg' },
    { id: 22, name: 'Knife Set', price: 69.99, rating: 5, category: 'Kitchen', image: 'knifes.jpg' },
    { id: 23, name: 'Cutting Board', price: 29.99, rating: 4, category: 'Kitchen', image: 'cuttingboard.jpg' },
    { id: 24, name: 'Mixing Bowls', price: 39.99, rating: 5, category: 'Kitchen', image: 'bowls.jpg' },
    { id: 25, name: 'Car Phone Holder', price: 19.99, rating: 4, category: 'Car', image: 'carholder.jpg' },
    { id: 26, name: 'Car Air Freshener', price: 9.99, rating: 4, category: 'Car', image: 'carair.jpg' },
    { id: 27, name: 'Dash Cam', price: 129.99, rating: 5, category: 'Car', image: 'dashcam.jpg' }
];

document.addEventListener('DOMContentLoaded', function() {
    renderPromoProducts();
    startCountdownTimer();
    addFloatingEmojis();
});

function getCategoryEmoji(category) {
    const emojis = {
        'Jewellery': '💎',
        'Skincare': '🧴',
        'Shoes': '👟',
        'Kitchen': '🍳',
        'Car': '🚗'
    };
    return emojis[category] || '📦';
}

function renderPromoProducts() {
    const grid = document.getElementById('promo-products-grid');
    
    grid.innerHTML = promoProducts.map(product => {
        const originalPrice = product.price;
        const salePrice = (product.price * 0.5).toFixed(2);
        const savings = (originalPrice - salePrice).toFixed(2);
        
        return `
            <div class="promo-product-card" data-product-id="${product.id}">
                <div class="promo-badge">50% OFF</div>
                <div class="savings-badge">Save $${savings}!</div>
                ${product.image ? 
                    `<img src="images/${product.image}" alt="${product.name}" class="product-image" onclick="viewProductDetail(${product.id})" style="cursor: pointer;">` :
                    `<div class="product-image product-placeholder" onclick="viewProductDetail(${product.id})" style="background: linear-gradient(135deg, #ff1493, #ff69b4); display: flex; align-items: center; justify-content: center; font-size: 4rem; color: white; cursor: pointer;">${getCategoryEmoji(product.category)}</div>`
                }
                <div class="product-category">${product.category}</div>
                <h3 onclick="viewProductDetail(${product.id})" style="cursor: pointer;">${product.name}</h3>
                <div class="rating">${generateStarRating(product.rating)} <span class="review-count">(${Math.floor(Math.random() * 500) + 50})</span></div>
                <div class="price-section">
                    <span class="original-price">$${originalPrice.toFixed(2)}</span>
                    <span class="sale-price">$${salePrice}</span>
                </div>
                <button class="add-to-cart promo-add-btn" onclick="addPromoToCart(${product.id})">
                    🛒 Add to Cart
                </button>
            </div>
        `;
    }).join('');
    
    // Add animation on scroll
    observeProductCards();
}

function addPromoToCart(productId) {
    const product = promoProducts.find(p => p.id === productId);
    if (product) {
        // Apply 50% discount
        const discountedProduct = {
            ...product,
            price: (product.price * 0.5),
            originalPrice: product.price,
            isPromo: true
        };
        
        addToCart(discountedProduct);
        
        // Fun animation
        const card = document.querySelector(`[data-product-id="${productId}"]`);
        card.classList.add('added-animation');
        
        // Show fun notification
        const funMessages = [
            `🎉 Woohoo! ${product.name} added at 50% OFF!`,
            `💰 Cha-ching! You just saved $${(product.price * 0.5).toFixed(2)}!`,
            `🔥 Hot deal! ${product.name} is yours at half price!`,
            `🎊 Amazing! ${product.name} added to your cart!`,
            `⚡ Lightning deal! ${product.name} secured!`
        ];
        
        const randomMessage = funMessages[Math.floor(Math.random() * funMessages.length)];
        showNotification(randomMessage);
        
        // Confetti effect
        createConfetti(card);
        
        setTimeout(() => {
            card.classList.remove('added-animation');
        }, 600);
    }
}

function startCountdownTimer() {
    // Set end time to 24 hours from now
    const endTime = new Date().getTime() + (24 * 60 * 60 * 1000);
    
    function updateTimer() {
        const now = new Date().getTime();
        const distance = endTime - now;
        
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
        
        if (distance < 0) {
            clearInterval(timerInterval);
            document.getElementById('sale-timer').innerHTML = '<p class="timer-expired">Sale Ended! 😢</p>';
        }
    }
    
    updateTimer();
    const timerInterval = setInterval(updateTimer, 1000);
}

function observeProductCards() {
    const cards = document.querySelectorAll('.promo-product-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.5s ease';
        observer.observe(card);
    });
}

function createConfetti(element) {
    const confettiColors = ['#ff1493', '#ff69b4', '#ffd700', '#00ff00', '#00bfff'];
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 15; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = rect.left + rect.width / 2 + 'px';
        confetti.style.top = rect.top + rect.height / 2 + 'px';
        confetti.style.backgroundColor = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        confetti.style.setProperty('--tx', (Math.random() - 0.5) * 200 + 'px');
        confetti.style.setProperty('--ty', (Math.random() - 0.5) * 200 + 'px');
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 1000);
    }
}

function addFloatingEmojis() {
    const emojis = ['🎉', '💰', '🔥', '⚡', '🎊', '💝', '🌟', '✨'];
    
    setInterval(() => {
        const emoji = document.createElement('div');
        emoji.className = 'floating-emoji';
        emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.left = Math.random() * 100 + '%';
        emoji.style.animationDuration = (Math.random() * 3 + 3) + 's';
        document.body.appendChild(emoji);
        
        setTimeout(() => emoji.remove(), 6000);
    }, 3000);
}
