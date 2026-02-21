/**
 * LUXE - Premium Fashion House
 * Main JavaScript File
 */

// ============================================
// Product Data
// ============================================
const products = [
    {
        id: 1,
        name: "Midnight Velvet Gown",
        category: "dresses",
        price: 1890,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80",
        images: [
            "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80",
            "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&q=80",
            "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80"
        ],
        description: "An exquisite velvet evening gown featuring a flowing silhouette, delicate embroidery, and a timeless elegant cut. Perfect for special occasions.",
        sizes: ["XS", "S", "M", "L", "XL"],
        featured: true
    },
    {
        id: 2,
        name: "Artisan Leather Tote",
        category: "bags",
        price: 1250,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80",
        images: [
            "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80",
            "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80"
        ],
        description: "Handcrafted from the finest Italian leather, this tote combines functionality with sophisticated design. Features gold-tone hardware and a spacious interior.",
        sizes: ["One Size"],
        featured: true
    },
    {
        id: 3,
        name: "Silk Cascade Blouse",
        category: "dresses",
        price: 890,
        image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600&q=80",
        images: [
            "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800&q=80",
            "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=800&q=80"
        ],
        description: "A luxurious silk blouse with cascading draping and pearl-button details. The epitome of effortless elegance.",
        sizes: ["XS", "S", "M", "L"],
        featured: true
    },
    {
        id: 4,
        name: "Heritage Gold Watch",
        category: "accessories",
        price: 3450,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
        images: [
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
            "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80"
        ],
        description: "A masterpiece of Swiss craftsmanship, featuring an 18k gold case, sapphire crystal, and a handmade leather strap.",
        sizes: ["One Size"],
        featured: true
    },
    {
        id: 5,
        name: "Celestial Crystal Earrings",
        category: "accessories",
        price: 680,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80",
        images: [
            "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80"
        ],
        description: "Stunning drop earrings featuring ethically sourced crystals set in 24k gold-plated brass. A statement piece for evening wear.",
        sizes: ["One Size"],
        featured: true
    },
    {
        id: 6,
        name: "Suede Point Toe Pumps",
        category: "shoes",
        price: 795,
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80",
        images: [
            "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80",
            "https://images.unsplash.com/photo-1518049362265-d5b2a6467637?w=800&q=80"
        ],
        description: "Elegant suede pumps with a sleek point toe and 100mm heel. Lined with soft leather for all-day comfort.",
        sizes: ["35", "36", "37", "38", "39", "40", "41"],
        featured: true
    },
    {
        id: 7,
        name: "Diamond Infinity Bracelet",
        category: "accessories",
        price: 5600,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80",
        images: [
            "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80"
        ],
        description: "An breathtaking bracelet featuring 3 carats of brilliant-cut diamonds set in platinum. The infinity symbol represents eternal elegance.",
        sizes: ["One Size"],
        featured: false
    },
    {
        id: 8,
        name: "Cashmere Wrap Coat",
        category: "dresses",
        price: 2890,
        image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80",
        images: [
            "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80",
            "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800&q=80"
        ],
        description: "A luxurious double-breasted coat crafted from 100% pure cashmere. Features a timeless silhouette with peak lapels.",
        sizes: ["XS", "S", "M", "L", "XL"],
        featured: false
    },
    {
        id: 9,
        name: "Quilted Chain Bag",
        category: "bags",
        price: 1680,
        image: "https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=600&q=80",
        images: [
            "https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=800&q=80"
        ],
        description: "Iconic quilted lambskin with signature diamond stitching. Finished with light gold hardware and a chain-link strap.",
        sizes: ["One Size"],
        featured: false
    },
    {
        id: 10,
        name: "Stiletto Strappy Heels",
        category: "shoes",
        price: 925,
        image: "https://images.unsplash.com/photo-1518049362265-d5b2a6467637?w=600&q=80",
        images: [
            "https://images.unsplash.com/photo-1518049362265-d5b2a6467637?w=800&q=80"
        ],
        description: "Gorgeous strappy stilettos with a 120mm heel. Crafted from lustrous satin with crystal embellishments.",
        sizes: ["35", "36", "37", "38", "39", "40"],
        featured: false
    },
    {
        id: 11,
        name: "Silk Scarf - Imperial",
        category: "accessories",
        price: 420,
        image: "https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?w=600&q=80",
        images: [
            "https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?w=800&q=80"
        ],
        description: "A stunning silk twill scarf featuring an exclusive hand-drawn print. Made in Italy using traditional techniques.",
        sizes: ["One Size"],
        featured: false
    },
    {
        id: 12,
        name: "Embroidered Evening Dress",
        category: "dresses",
        price: 2450,
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&q=80",
        images: [
            "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&q=80"
        ],
        description: "A show-stopping gown featuring intricate hand embroidery, sheer tulle overlay, and a dramatic train.",
        sizes: ["XS", "S", "M", "L"],
        featured: false
    }
];

// ============================================
// State Management
// ============================================
let cart = JSON.parse(localStorage.getItem('luxeCart')) || [];
let currentCategory = 'all';
let currentMaxPrice = 2000;
let currentSearchTerm = '';
let selectedProduct = null;
let selectedSize = null;

// ============================================
// DOM Elements
// ============================================
const navbar = document.getElementById('navbar');
const cartDrawer = document.getElementById('cart-drawer');
const cartPanel = document.getElementById('cart-panel');
const cartItems = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartSubtotal = document.getElementById('cart-subtotal');
const searchOverlay = document.getElementById('search-overlay');
const searchInput = document.getElementById('search-input');
const mobileMenu = document.getElementById('mobile-menu');
const priceDisplay = document.getElementById('price-display');
const noResults = document.getElementById('no-results');

// ============================================
// Initialization
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Initialize AOS animations
    AOS.init({
        duration: 800,
        once: true,
        offset: 100
    });
    
    // Load initial content
    renderFeaturedProducts();
    renderShopProducts();
    
    // Update cart UI
    updateCartUI();
    
    // Setup event listeners
    setupEventListeners();
    
    // Initialize navbar scroll effect
    window.addEventListener('scroll', handleNavbarScroll);
}

// ============================================
// Navigation
// ============================================
function navigateTo(page) {
    // Hide all pages
    const pages = ['home', 'shop', 'product', 'about', 'contact', 'checkout'];
    pages.forEach(p => {
        const element = document.getElementById(`${p}-page`);
        if (element) {
            element.classList.add('hidden');
        }
    });
    
    // Show selected page
    const selectedPage = document.getElementById(`${page}-page`);
    if (selectedPage) {
        selectedPage.classList.remove('hidden');
        selectedPage.classList.add('page-transition');
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Reinitialize AOS for new content
        setTimeout(() => {
            AOS.refresh();
        }, 100);
    }
    
    // Update URL hash
    window.location.hash = page;
}

function handleNavbarScroll() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// ============================================
// Mobile Menu
// ============================================
function toggleMobileMenu() {
    mobileMenu.classList.toggle('hidden');
}

// ============================================
// Search
// ============================================
function toggleSearch() {
    searchOverlay.classList.toggle('hidden');
    if (!searchOverlay.classList.contains('hidden')) {
        setTimeout(() => searchInput.focus(), 100);
    }
}

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const searchTerm = e.target.value.toLowerCase();
        filterProducts(currentCategory);
        searchProducts(searchTerm);
        toggleSearch();
        navigateTo('shop');
    }
});

// ============================================
// Cart Functions
// ============================================
function toggleCart() {
    cartDrawer.classList.toggle('hidden');
    if (!cartDrawer.classList.contains('hidden')) {
        setTimeout(() => cartPanel.classList.add('open'), 10);
        renderCartItems();
    } else {
        cartPanel.classList.remove('open');
    }
}

function addToCart(productId, size = null) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Check if product already exists in cart
    const existingItem = cart.find(item => item.id === productId && item.size === size);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            size: size || 'One Size',
            quantity: 1
        });
    }
    
    // Save to localStorage
    saveCart();
    
    // Update UI
    updateCartUI();
    
    // Show toast notification
    showToast(`${product.name} added to bag`);
}

function removeFromCart(productId, size) {
    cart = cart.filter(item => !(item.id === productId && item.size === size));
    saveCart();
    updateCartUI();
    renderCartItems();
}

function updateQuantity(productId, size, change) {
    const item = cart.find(item => item.id === productId && item.size === size);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId, size);
        } else {
            saveCart();
            updateCartUI();
            renderCartItems();
        }
    }
}

function saveCart() {
    localStorage.setItem('luxeCart', JSON.stringify(cart));
}

function updateCartUI() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update subtotal
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartSubtotal.textContent = formatPrice(subtotal);
}

function renderCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-shopping-bag"></i>
                <p class="text-gray-400">Your bag is empty</p>
            </div>
        `;
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <h3 class="cart-item-title">${item.name}</h3>
                <p class="cart-item-price">${formatPrice(item.price)}</p>
                <p class="text-gray-500 text-sm mb-2">Size: ${item.size}</p>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, '${item.size}', -1)">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="quantity-value">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, '${item.size}', 1)">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id}, '${item.size}')">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
}

// ============================================
// Product Rendering
// ============================================
function renderFeaturedProducts() {
    const container = document.getElementById('featured-products');
    const featured = products.filter(p => p.featured);
    
    container.innerHTML = featured.map(product => createProductCard(product)).join('');
    
    // Initialize AOS for new elements
    AOS.refresh();
}

function renderShopProducts() {
    const container = document.getElementById('shop-products');
    let filteredProducts = products;
    
    // Filter by category
    if (currentCategory !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === currentCategory);
    }
    
    // Filter by price
    filteredProducts = filteredProducts.filter(p => p.price <= currentMaxPrice);
    
    // Filter by search
    if (currentSearchTerm) {
        filteredProducts = filteredProducts.filter(p => 
            p.name.toLowerCase().includes(currentSearchTerm) ||
            p.category.toLowerCase().includes(currentSearchTerm)
        );
    }
    
    // Show/hide no results
    if (filteredProducts.length === 0) {
        container.classList.add('hidden');
        noResults.classList.remove('hidden');
    } else {
        container.classList.remove('hidden');
        noResults.classList.add('hidden');
        container.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
    }
    
    // Initialize AOS for new elements
    AOS.refresh();
}

function createProductCard(product) {
    return `
        <div class="product-card" data-aos="fade-up">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-overlay">
                    <button class="quick-view-btn" onclick="viewProduct(${product.id})">
                        Quick View
                    </button>
                </div>
                ${product.featured ? '<span class="badge">New</span>' : ''}
            </div>
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">${formatPrice(product.price)}</p>
            </div>
        </div>
    `;
}

// ============================================
// Product Details
// ============================================
function viewProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    selectedProduct = product;
    selectedSize = null;
    
    navigateTo('product');
    renderProductDetails();
}

function renderProductDetails() {
    if (!selectedProduct) return;
    
    const container = document.getElementById('product-details');
    
    container.innerHTML = `
        <!-- Product Gallery -->
        <div class="product-gallery" data-aos="fade-right">
            <img src="${selectedProduct.images[0]}" alt="${selectedProduct.name}" class="product-gallery-main" id="main-image">
            <div class="product-gallery-thumbs">
                ${selectedProduct.images.map((img, index) => `
                    <img src="${img}" alt="${selectedProduct.name}" 
                        class="product-gallery-thumb ${index === 0 ? 'active' : ''}"
                        onclick="changeImage('${img}', this)">
                `).join('')}
            </div>
        </div>
        
        <!-- Product Info -->
        <div data-aos="fade-left">
            <p class="text-gold text-sm tracking-[0.3em] uppercase mb-3">${selectedProduct.category}</p>
            <h1 class="font-serif text-4xl md:text-5xl text-white mb-4">${selectedProduct.name}</h1>
            <p class="text-3xl text-gold font-semibold mb-6">${formatPrice(selectedProduct.price)}</p>
            <p class="text-gray-400 leading-relaxed mb-8">${selectedProduct.description}</p>
            
            <!-- Size Selection -->
            <div class="mb-8">
                <p class="text-white font-semibold mb-3">Select Size</p>
                <div class="size-options">
                    ${selectedProduct.sizes.map(size => `
                        <button class="size-option" onclick="selectSize('${size}', this)">
                            ${size}
                        </button>
                    `).join('')}
                </div>
                <a href="#" class="text-gold text-sm mt-2 inline-block">Size Guide</a>
            </div>
            
            <!-- Quantity -->
            <div class="mb-8">
                <p class="text-white font-semibold mb-3">Quantity</p>
                <div class="product-quantity">
                    <button class="quantity-btn" onclick="updateDetailQuantity(-1)">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="quantity-value text-xl" id="detail-quantity">1</span>
                    <button class="quantity-btn" onclick="updateDetailQuantity(1)">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
            
            <!-- Add to Cart -->
            <button onclick="addToCartFromDetails()" id="add-to-cart-btn" class="w-full bg-gold hover:bg-gold-light text-black font-semibold py-4 tracking-wider transition-colors duration-300 mb-4" disabled>
                ADD TO BAG
            </button>
            
            <!-- Product Details -->
            <div class="border-t border-black-lighter pt-6 mt-6">
                <div class="flex justify-between py-2 text-gray-400">
                    <span>Category</span>
                    <span class="text-white capitalize">${selectedProduct.category}</span>
                </div>
                <div class="flex justify-between py-2 text-gray-400">
                    <span>SKU</span>
                    <span class="text-white">LUXE-${selectedProduct.id.toString().padStart(4, '0')}</span>
                </div>
            </div>
        </div>
    `;
    
    // Initialize AOS
    AOS.refresh();
}

let detailQuantity = 1;

function updateDetailQuantity(change) {
    detailQuantity = Math.max(1, detailQuantity + change);
    document.getElementById('detail-quantity').textContent = detailQuantity;
}

function selectSize(size, element) {
    selectedSize = size;
    
    // Update UI
    document.querySelectorAll('.size-option').forEach(btn => btn.classList.remove('selected'));
    element.classList.add('selected');
    
    // Enable add to cart button
    document.getElementById('add-to-cart-btn').disabled = false;
}

function addToCartFromDetails() {
    if (!selectedSize) {
        showToast('Please select a size');
        return;
    }
    
    // Add item(s) based on quantity
    for (let i = 0; i < detailQuantity; i++) {
        addToCart(selectedProduct.id, selectedSize);
    }
    
    // Reset quantity
    detailQuantity = 1;
    document.getElementById('detail-quantity').textContent = 1;
    
    // Open cart
    toggleCart();
}

function changeImage(src, element) {
    document.getElementById('main-image').src = src;
    document.querySelectorAll('.product-gallery-thumb').forEach(thumb => thumb.classList.remove('active'));
    element.classList.add('active');
}

// ============================================
// Filtering & Search
// ============================================
function filterProducts(category) {
    currentCategory = category;
    
    // Update filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.dataset.category === category) {
            btn.classList.add('active', 'bg-gold', 'text-black', 'border-gold');
            btn.classList.remove('border-black-lighter', 'text-white', 'hover:border-gold', 'hover:text-gold');
        } else {
            btn.classList.remove('active', 'bg-gold', 'text-black', 'border-gold');
            btn.classList.add('border-black-lighter', 'text-white', 'hover:border-gold', 'hover:text-gold');
        }
    });
    
    renderShopProducts();
}

function searchProducts(term) {
    currentSearchTerm = term.toLowerCase();
    renderShopProducts();
}

function filterByPrice(value) {
    currentMaxPrice = parseInt(value);
    priceDisplay.textContent = `${formatPrice(0)} - ${formatPrice(currentMaxPrice)}`;
    renderShopProducts();
}

function resetFilters() {
    currentCategory = 'all';
    currentMaxPrice = 2000;
    currentSearchTerm = '';
    
    // Reset UI
    document.getElementById('price-filter').value = 2000;
    priceDisplay.textContent = `${formatPrice(0)} - ${formatPrice(2000)}`;
    document.getElementById('shop-search').value = '';
    
    filterProducts('all');
}

// ============================================
// Checkout
// ============================================
function renderCheckoutItems() {
    const container = document.getElementById('checkout-items');
    const subtotalEl = document.getElementById('checkout-subtotal');
    const taxEl = document.getElementById('checkout-tax');
    const totalEl = document.getElementById('checkout-total');
    
    if (cart.length === 0) {
        container.innerHTML = '<p class="text-gray-400 text-center py-8">Your cart is empty</p>';
        subtotalEl.textContent = '$0.00';
        taxEl.textContent = '$0.00';
        totalEl.textContent = '$0.00';
        return;
    }
    
    container.innerHTML = cart.map(item => `
        <div class="flex items-center gap-4">
            <img src="${item.image}" alt="${item.name}" class="w-16 h-20 object-cover">
            <div class="flex-1">
                <p class="text-white font-semibold">${item.name}</p>
                <p class="text-gray-500 text-sm">Size: ${item.size} | Qty: ${item.quantity}</p>
                <p class="text-gold">${formatPrice(item.price * item.quantity)}</p>
            </div>
        </div>
    `).join('');
    
    // Calculate totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;
    
    subtotalEl.textContent = formatPrice(subtotal);
    taxEl.textContent = formatPrice(tax);
    totalEl.textContent = formatPrice(total);
}

function handleCheckout(event) {
    event.preventDefault();
    
    // Validate form
    const firstName = document.getElementById('first-name').value;
    const lastName = document.getElementById('last-name').value;
    const email = document.getElementById('checkout-email').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    const postalCode = document.getElementById('postal-code').value;
    const country = document.getElementById('country').value;
    
    if (!firstName || !lastName || !email || !phone || !address || !city || !postalCode || !country) {
        showToast('Please fill in all required fields');
        return;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showToast('Please enter a valid email address');
        return;
    }
    
    if (cart.length === 0) {
        showToast('Your cart is empty');
        return;
    }
    
    // Simulate order processing
    showToast('Order placed successfully! Thank you for your purchase.');
    
    // Clear cart
    cart = [];
    saveCart();
    updateCartUI();
    
    // Redirect to home
    setTimeout(() => {
        navigateTo('home');
    }, 2000);
}

// Update checkout items when navigating to checkout
const originalNavigateTo = navigateTo;
navigateTo = function(page) {
    originalNavigateTo(page);
    if (page === 'checkout') {
        renderCheckoutItems();
    }
};

// ============================================
// Contact Form
// ============================================
function handleContact(event) {
    event.preventDefault();
    
    let isValid = true;
    
    // Get form values
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const subject = document.getElementById('contact-subject').value.trim();
    const message = document.getElementById('contact-message').value.trim();
    
    // Validate name
    if (!name) {
        document.getElementById('name-error').classList.remove('hidden');
        isValid = false;
    } else {
        document.getElementById('name-error').classList.add('hidden');
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        document.getElementById('email-error').classList.remove('hidden');
        isValid = false;
    } else {
        document.getElementById('email-error').classList.add('hidden');
    }
    
    // Validate subject
    if (!subject) {
        document.getElementById('subject-error').classList.remove('hidden');
        isValid = false;
    } else {
        document.getElementById('subject-error').classList.add('hidden');
    }
    
    // Validate message
    if (!message) {
        document.getElementById('message-error').classList.remove('hidden');
        isValid = false;
    } else {
        document.getElementById('message-error').classList.add('hidden');
    }
    
    if (isValid) {
        // Show success message
        document.getElementById('contact-success').classList.remove('hidden');
        
        // Reset form
        event.target.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            document.getElementById('contact-success').classList.add('hidden');
        }, 5000);
    }
}

// ============================================
// Newsletter
// ============================================
function handleNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input').value;
    
    if (email) {
        showToast('Thank you for subscribing!');
        event.target.reset();
    }
}

// ============================================
// Utility Functions
// ============================================
function formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(price);
}

function showToast(message) {
    // Remove existing toast if any
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    // Create toast
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    // Show toast
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Hide and remove toast
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ============================================
// Event Listeners
// ============================================
function setupEventListeners() {
    // Close cart when clicking outside
    cartDrawer.addEventListener('click', (e) => {
        if (e.target === cartDrawer) {
            toggleCart();
        }
    });
    
    // Close search on escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (!searchOverlay.classList.contains('hidden')) {
                toggleSearch();
            }
            if (!cartDrawer.classList.contains('hidden')) {
                toggleCart();
            }
        }
    });
    
    // Handle hash navigation on load
    if (window.location.hash) {
        const page = window.location.hash.slice(1);
        navigateTo(page);
    }
}

// ============================================
// Smooth Scroll for Anchors
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
