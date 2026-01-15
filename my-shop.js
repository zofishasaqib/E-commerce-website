// My Shop JavaScript - Products without discount
const shopProducts = [
    { id: 1, name: 'Wireless Headphones', price: 99.99, rating: 5, category: 'electronics', image: 'wirelessheadphones.jpg', reviews: 245 },
    { id: 2, name: 'Smart Watch', price: 199.99, rating: 4, category: 'electronics', image: 'smartwatch.jpg', reviews: 189 },
    { id: 3, name: 'Laptop Backpack', price: 49.99, rating: 5, category: 'fashion', image: 'laptopbackpack.jpg', reviews: 312 },
    { id: 4, name: 'Bluetooth Speaker', price: 79.99, rating: 4, category: 'electronics', image: 'bluetoothspeaker.jpg', reviews: 156 },
    { id: 5, name: 'Running Shoes', price: 129.99, rating: 5, category: 'sports', image: 'runningshoes.jpg', reviews: 428 },
    { id: 6, name: 'Coffee Maker', price: 89.99, rating: 4, category: 'home', image: 'coffeemaker.jpg', reviews: 203 },
    { id: 7, name: 'Yoga Mat', price: 29.99, rating: 5, category: 'sports', image: 'yogamat.jpg', reviews: 367 },
    { id: 8, name: 'Desk Lamp', price: 39.99, rating: 4, category: 'home', image: 'desklamp.jpg', reviews: 178 },
    { id: 9, name: 'Sunglasses', price: 59.99, rating: 5, category: 'fashion', image: 'sunglasses.jpg', reviews: 291 },
    { id: 10, name: 'Water Bottle', price: 24.99, rating: 4, category: 'sports', image: 'waterbottles.jpg', reviews: 145 },
    { id: 11, name: 'Wall Clock', price: 34.99, rating: 5, category: 'home', image: 'wallclock.jpg', reviews: 234 },
    { id: 12, name: 'Wireless Mouse', price: 19.99, rating: 4, category: 'electronics', image: 'ledmouse.jpg', reviews: 167 },
    { id: 13, name: 'Charging Cables', price: 16.99, rating: 5, category: 'electronics', image: 'chargingcables.jpg', reviews: 389 },
    { id: 14, name: 'Gold Earrings', price: 149.99, rating: 5, category: 'jewellery', image: 'gold.jpg', reviews: 276 },
    { id: 15, name: 'Silver Bracelet', price: 79.99, rating: 4, category: 'jewellery', image: 'silver.jpg', reviews: 198 },
    { id: 16, name: 'Face Serum', price: 45.99, rating: 5, category: 'skincare', image: 'faceserum.jpg', reviews: 412 },
    { id: 17, name: 'Moisturizer Cream', price: 34.99, rating: 4, category: 'skincare', image: 'moisturizer.jpg', reviews: 267 },
    { id: 18, name: 'Sunscreen SPF 50', price: 24.99, rating: 5, category: 'skincare', image: 'sunscreen.jpg', reviews: 345 },
    { id: 19, name: 'Leather Boots', price: 159.99, rating: 5, category: 'shoes', image: 'leather.jpg', reviews: 298 },
    { id: 20, name: 'Sneakers', price: 89.99, rating: 4, category: 'shoes', image: 'sneakers.jpg', reviews: 223 },
    { id: 21, name: 'Formal Shoes', price: 119.99, rating: 5, category: 'shoes', image: 'formal.jpg', reviews: 187 },
    { id: 22, name: 'Knife Set', price: 69.99, rating: 5, category: 'kitchen', image: 'knifes.jpg', reviews: 356 },
    { id: 23, name: 'Cutting Board', price: 29.99, rating: 4, category: 'kitchen', image: 'cuttingboard.jpg', reviews: 201 },
    { id: 24, name: 'Mixing Bowls', price: 39.99, rating: 5, category: 'kitchen', image: 'bowls.jpg', reviews: 289 },
    { id: 25, name: 'Car Phone Holder', price: 19.99, rating: 4, category: 'car', image: 'carholder.jpg', reviews: 167 },
    { id: 26, name: 'Car Air Freshener', price: 9.99, rating: 4, category: 'car', image: 'carair.jpg', reviews: 134 },
    { id: 27, name: 'Dash Cam', price: 129.99, rating: 5, category: 'car', image: 'dashcam.jpg', reviews: 312 },
    { id: 28, name: 'Diamond Necklace', price: 299.99, rating: 5, category: 'jewellery', image: 'diamond.jpg', reviews: 456 }
];

let filteredProducts = [...shopProducts];
let currentCategory = 'all';

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    setupFilters();
    setupMobileFilters();
    setupCategoryItems();
});

// Setup category items in the categories section
function setupCategoryItems() {
    const categoryItems = document.querySelectorAll('.category-item');
    
    categoryItems.forEach(item => {
        item.addEventListener('click', function() {
            const category = this.dataset.category;
            
            // Update filter buttons
            const filterBtns = document.querySelectorAll('.filter-btn');
            filterBtns.forEach(btn => btn.classList.remove('active'));
            
            const targetBtn = document.querySelector(`[data-category="${category}"]`);
            if (targetBtn) {
                targetBtn.classList.add('active');
            }
            
            // Update current category and filter
            currentCategory = category;
            filterProducts();
            
            // Scroll to products section
            document.getElementById('shop-products-grid').scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        });
    });
}

// Render products
function renderProducts() {
    const grid = document.getElementById('shop-products-grid');
    const categoryMap = {
        electronics: 'Electronics', fashion: 'Fashion', home: 'Home & Living',
        sports: 'Sports', jewellery: 'Jewellery', skincare: 'Skincare',
        shoes: 'Shoes', kitchen: 'Kitchen', car: 'Car Products'
    };
    
    grid.innerHTML = filteredProducts.map(product => `
        <div class="shop-product-card" data-category="${product.category}">
            <div class="product-image-container">
                <img src="images/${product.image}" alt="${product.name}" class="product-image" onclick="viewProduct(${product.id})">
            </div>
            <div class="product-info">
                <div class="product-category">${categoryMap[product.category]}</div>
                <h3 class="product-name" onclick="viewProduct(${product.id})">${product.name}</h3>
                <div class="product-rating">
                    ${'★'.repeat(product.rating)}${'☆'.repeat(5-product.rating)}
                    <span class="review-count">(${product.reviews})</span>
                </div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart-btn" onclick="addShopProductToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
    
    updateProductCount();
}

// Setup filters
function setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const sortSelect = document.getElementById('sort-select');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentCategory = this.dataset.category;
            filterProducts();
        });
    });
    
    sortSelect.addEventListener('change', function() {
        sortProducts(this.value);
    });
}

// Filter products
function filterProducts() {
    if (currentCategory === 'all') {
        filteredProducts = [...shopProducts];
    } else {
        filteredProducts = shopProducts.filter(p => p.category === currentCategory);
    }
    renderProducts();
}

// Sort products
function sortProducts(sortType) {
    switch(sortType) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'name-az':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        default:
            return;
    }
    renderProducts();
}

// Mobile filters
function setupMobileFilters() {
    const mobileFilterBtn = document.getElementById('mobile-filter-btn');
    const filtersPanel = document.getElementById('filters-panel');
    const closeFilters = document.getElementById('close-filters');
    
    mobileFilterBtn.addEventListener('click', () => {
        filtersPanel.classList.add('show');
        document.body.style.overflow = 'hidden';
    });
    
    closeFilters.addEventListener('click', () => {
        filtersPanel.classList.remove('show');
        document.body.style.overflow = 'auto';
    });
    
    // Close on outside click
    filtersPanel.addEventListener('click', (e) => {
        if (e.target === filtersPanel) {
            filtersPanel.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    });
}

// Update product count
function updateProductCount() {
    const count = filteredProducts.length;
    document.getElementById('products-count').textContent = `Showing ${count} products`;
}

// Add to cart
function addShopProductToCart(productId) {
    const product = shopProducts.find(p => p.id === productId);
    if (product) {
        addToCart(product);
        showNotification(`${product.name} added to cart!`);
    }
}

// Navigate to product detail
function viewProduct(productId) {
    sessionStorage.setItem('selectedProductId', productId);
    window.location.href = 'product-detail.html';
}

// Responsive handling
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        document.getElementById('filters-panel').classList.remove('show');
        document.body.style.overflow = 'auto';
    }
});