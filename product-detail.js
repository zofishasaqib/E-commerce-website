// Product Detail Page JavaScript
let quantity = 1;
let currentImageIndex = 0;
let currentProduct = null;

// Product database (complete list matching products.js)
const allProducts = [
    { id: 1, name: 'Wireless Headphones', price: 99.99, rating: 5, category: 'Electronics', image: 'wirelessheadphones.jpg', description: 'Experience premium sound quality with advanced noise cancellation technology, 30-hour battery life, and comfortable over-ear design.' },
    { id: 2, name: 'Smart Watch', price: 199.99, rating: 4, category: 'Electronics', image: 'smartwatch.jpg', description: 'Stay connected with this feature-rich smartwatch. Track your fitness, receive notifications, and monitor your health.' },
    { id: 3, name: 'Laptop Backpack', price: 49.99, rating: 5, category: 'Fashion', image: 'laptopbackpack.jpg', description: 'Durable and stylish laptop backpack with multiple compartments, padded laptop sleeve, and water-resistant material.' },
    { id: 4, name: 'Bluetooth Speaker', price: 79.99, rating: 4, category: 'Electronics', image: 'bluetoothspeaker.jpg', description: 'Portable wireless speaker with powerful sound, long battery life, and waterproof design.' },
    { id: 5, name: 'Running Shoes', price: 129.99, rating: 5, category: 'Sports', image: 'runningshoes.jpg', description: 'Lightweight running shoes with excellent cushioning and support for your daily runs.' },
    { id: 6, name: 'Coffee Maker', price: 89.99, rating: 4, category: 'Home & Living', image: 'coffeemaker.jpg', description: 'Brew perfect coffee every morning with this programmable coffee maker featuring auto-shutoff and thermal carafe.' },
    { id: 7, name: 'Yoga Mat', price: 29.99, rating: 5, category: 'Sports', image: 'yogamat.jpg', description: 'Non-slip yoga mat with excellent grip and cushioning for comfortable workouts and meditation sessions.' },
    { id: 8, name: 'Desk Lamp', price: 39.99, rating: 4, category: 'Home & Living', image: 'desklamp.jpg', description: 'Adjustable LED desk lamp with multiple brightness levels and color temperatures for optimal workspace lighting.' },
    { id: 9, name: 'Sunglasses', price: 59.99, rating: 5, category: 'Fashion', image: 'sunglasses.jpg', description: 'Stylish sunglasses with UV protection and polarized lenses for clear vision and eye protection.' },
    { id: 10, name: 'Water Bottle', price: 24.99, rating: 4, category: 'Sports', image: 'waterbottles.jpg', description: 'Insulated stainless steel water bottle that keeps drinks cold for 24 hours or hot for 12 hours.' },
    { id: 11, name: 'Wall Clock', price: 34.99, rating: 5, category: 'Home & Living', image: 'wallclock.jpg', description: 'Modern wall clock with silent movement and elegant design perfect for any room in your home.' },
    { id: 12, name: 'Wireless Mouse', price: 19.99, rating: 4, category: 'Electronics', image: 'ledmouse.jpg', description: 'Ergonomic wireless mouse with precision tracking, long battery life, and comfortable grip for extended use.' },
    { id: 13, name: 'Charging Cables', price: 16.99, rating: 5, category: 'Electronics', image: 'chargingcables.jpg', description: 'High-quality charging cables compatible with multiple devices. Fast charging and durable design.' },
    { id: 14, name: 'Gold Earrings', price: 149.99, rating: 5, category: 'Jewellery', image: 'gold.jpg', description: 'Elegant gold earrings crafted with premium materials, perfect for special occasions or everyday wear.' },
    { id: 15, name: 'Silver Bracelet', price: 79.99, rating: 4, category: 'Jewellery', image: 'silver.jpg', description: 'Beautiful silver bracelet with intricate design and comfortable fit for any wrist size.' },
    { id: 16, name: 'Face Serum', price: 45.99, rating: 5, category: 'Skincare', image: 'faceserum.jpg', description: 'Anti-aging face serum with vitamin C and hyaluronic acid for radiant, youthful-looking skin.' },
    { id: 17, name: 'Moisturizer Cream', price: 34.99, rating: 4, category: 'Skincare', image: 'moisturizer.jpg', description: 'Hydrating moisturizer cream suitable for all skin types, providing long-lasting moisture and protection.' },
    { id: 18, name: 'Sunscreen SPF 50', price: 24.99, rating: 5, category: 'Skincare', image: 'sunscreen.jpg', description: 'Broad-spectrum sunscreen with SPF 50 protection, water-resistant and suitable for daily use.' },
    { id: 19, name: 'Leather Boots', price: 159.99, rating: 5, category: 'Shoes', image: 'leather.jpg', description: 'Premium leather boots with durable construction and comfortable fit for all-day wear.' },
    { id: 20, name: 'Sneakers', price: 89.99, rating: 4, category: 'Shoes', image: 'sneakers.jpg', description: 'Comfortable sneakers with breathable material and cushioned sole for everyday activities.' },
    { id: 21, name: 'Formal Shoes', price: 119.99, rating: 5, category: 'Shoes', image: 'formal.jpg', description: 'Classic formal shoes made from genuine leather, perfect for business meetings and special events.' },
    { id: 22, name: 'Knife Set', price: 69.99, rating: 5, category: 'Kitchen', image: 'knifes.jpg', description: 'Professional knife set with sharp stainless steel blades and ergonomic handles for precise cutting.' },
    { id: 23, name: 'Cutting Board', price: 29.99, rating: 4, category: 'Kitchen', image: 'cuttingboard.jpg', description: 'Durable bamboo cutting board with juice groove and non-slip feet for safe food preparation.' },
    { id: 24, name: 'Mixing Bowls', price: 39.99, rating: 5, category: 'Kitchen', image: 'bowls.jpg', description: 'Set of stainless steel mixing bowls in various sizes with non-slip bases and pour spouts.' },
    { id: 25, name: 'Car Phone Holder', price: 19.99, rating: 4, category: 'Car Products', image: 'carholder.jpg', description: 'Universal car phone holder with 360-degree rotation and secure grip for safe hands-free driving.' },
    { id: 26, name: 'Car Air Freshener', price: 9.99, rating: 4, category: 'Car Products', image: 'carair.jpg', description: 'Long-lasting car air freshener with pleasant fragrance to keep your vehicle smelling fresh.' },
    { id: 27, name: 'Dash Cam', price: 129.99, rating: 5, category: 'Car Products', image: 'dashcam.jpg', description: 'HD dash cam with night vision, loop recording, and G-sensor for complete driving protection.' },
    { id: 28, name: 'Diamond Necklace', price: 299.99, rating: 5, category: 'Jewellery', image: 'diamond.jpg', description: 'Stunning diamond necklace with brilliant cut stones and elegant setting, perfect for special occasions.' }
];

document.addEventListener('DOMContentLoaded', function() {
    loadProductDetails();
    initializeProductDetail();
});

function loadProductDetails() {
    // Get product ID from sessionStorage
    const productId = parseInt(sessionStorage.getItem('selectedProductId'));
    
    if (productId) {
        currentProduct = allProducts.find(p => p.id === productId);
        
        if (currentProduct) {
            // Update product details
            document.getElementById('product-title').textContent = currentProduct.name;
            document.getElementById('product-name-breadcrumb').textContent = currentProduct.name;
            document.getElementById('product-price').textContent = `$${currentProduct.price.toFixed(2)}`;
            document.getElementById('product-description').textContent = currentProduct.description;
            
            // Update main image
            const mainImage = document.getElementById('main-product-image');
            mainImage.src = `images/${currentProduct.image}`;
            mainImage.alt = currentProduct.name;
            
            // Update rating
            const ratingStars = '★'.repeat(currentProduct.rating) + '☆'.repeat(5 - currentProduct.rating);
            document.getElementById('product-rating').textContent = ratingStars;
            
            // Update thumbnails with the same image (you can add more images later)
            const thumbnails = document.querySelectorAll('.thumbnail');
            thumbnails.forEach(thumb => {
                thumb.src = `images/${currentProduct.image}`;
                thumb.alt = currentProduct.name;
            });
        }
    }
}

function initializeProductDetail() {
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.getElementById('main-product-image');

    // Quantity controls
    const decreaseBtn = document.getElementById('decrease-qty');
    const increaseBtn = document.getElementById('increase-qty');
    const quantityInput = document.getElementById('quantity-input');
    
    if (decreaseBtn) {
        decreaseBtn.addEventListener('click', function() {
            if (quantity > 1) {
                quantity--;
                quantityInput.value = quantity;
            }
        });
    }
    
    if (increaseBtn) {
        increaseBtn.addEventListener('click', function() {
            if (quantity < 15) {
                quantity++;
                quantityInput.value = quantity;
            }
        });
    }

    // Add to cart
    const addToCartBtn = document.getElementById('add-to-cart-detail');
    if (addToCartBtn && currentProduct) {
        addToCartBtn.addEventListener('click', function() {
            const product = {
                id: currentProduct.id,
                name: currentProduct.name,
                price: currentProduct.price,
                quantity: quantity,
                image: currentProduct.image
            };
            
            addToCart(product);
            showNotification(`Added ${quantity} ${product.name}(s) to cart!`);
        });
    }

    // Buy now
    const buyNowBtn = document.getElementById('buy-now-btn');
    if (buyNowBtn && currentProduct) {
        buyNowBtn.addEventListener('click', function() {
            const product = {
                id: currentProduct.id,
                name: currentProduct.name,
                price: currentProduct.price,
                quantity: quantity,
                image: currentProduct.image
            };
            
            addToCart(product);
            window.location.href = 'checkout.html';
        });
    }

    // Image gallery - simple thumbnail switching
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function() {
            thumbnails.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            currentImageIndex = parseInt(this.dataset.index);
            
            // Update main image
            if (mainImage) {
                mainImage.src = this.src;
                mainImage.alt = this.alt;
            }
        });
    });

    // Tab navigation
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabName = this.dataset.tab;
            
            tabButtons.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));
            
            this.classList.add('active');
            const targetPanel = document.getElementById(`${tabName}-tab`);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
}
