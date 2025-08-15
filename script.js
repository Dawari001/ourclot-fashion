// Global variables
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let products = {
    clothing: [
        {
            id: 'c1',
            name: 'Elegant Evening Dress',
            price: 299.99,
            originalPrice: 399.99,
            image: 'https://pixabay.com/get/gf45499b4de1f40d71a3d75c9f03b3b9ed8994f554a85cb03e277c937dcfe031cccbe3911c928be1ff4741d596c29c23826811856ed5dd83a02193e9411c79cc9_1280.jpg',
            category: 'clothing',
            description: 'A stunning evening dress perfect for special occasions. Made from premium materials with exquisite attention to detail.',
            sizes: ['XS', 'S', 'M', 'L', 'XL'],
            featured: true
        },
        {
            id: 'c2',
            name: 'Designer Blazer',
            price: 199.99,
            originalPrice: 249.99,
            image: 'https://pixabay.com/get/g8bccee0eee2991947f4bf81ea1fe763e9d8ad1d5c9b9d741ab0f0ff372ec9c0641a31486513970ef477d8605473d8664c76129708f0eaebd407c5c6bc51a24a5_1280.jpg',
            category: 'clothing',
            description: 'Professional blazer that combines style and comfort. Perfect for business meetings or casual elegance.',
            sizes: ['XS', 'S', 'M', 'L', 'XL'],
            featured: true
        },
        {
            id: 'c3',
            name: 'Casual Summer Top',
            price: 89.99,
            originalPrice: 119.99,
            image: 'https://pixabay.com/get/g1c9633b6bf6fb91843a8f61a2d305ed284381e62136070139203fcf03db277a691004c88c5e5b7270ffa7fae2ac18f788fe88026e7eedb6988d2e3f2443e997c_1280.jpg',
            category: 'clothing',
            description: 'Light and breezy summer top made from breathable fabric. Perfect for warm days.',
            sizes: ['XS', 'S', 'M', 'L', 'XL'],
            featured: false
        },
        {
            id: 'c4',
            name: 'Vintage Denim Jacket',
            price: 159.99,
            originalPrice: 199.99,
            image: 'https://pixabay.com/get/g0d67d2f867bcd4729d733cbca4d072e07f858266496bc346ce5067a132127b5ec2e49a626ac91f6ae97f5e21e201749f3853d8d496b47a3215ef09c66419d213_1280.jpg',
            category: 'clothing',
            description: 'Classic denim jacket with vintage styling. A timeless piece for your wardrobe.',
            sizes: ['XS', 'S', 'M', 'L', 'XL'],
            featured: false
        },
        {
            id: 'c5',
            name: 'Floral Print Dress',
            price: 179.99,
            originalPrice: 229.99,
            image: 'https://pixabay.com/get/g22841c91a84924d88e577d6e755e4a3712cfd0998478df63f55d63c43d485729efb6320691c30a4aeacc99fb239ca7048d6c3465af75199c3b79c29a71ce0dac_1280.jpg',
            category: 'clothing',
            description: 'Beautiful floral print dress that brings elegance to any occasion.',
            sizes: ['XS', 'S', 'M', 'L', 'XL'],
            featured: true
        },
        {
            id: 'c6',
            name: 'Silk Blouse',
            price: 149.99,
            originalPrice: 189.99,
            image: 'https://pixabay.com/get/gbd6d276578cb14107eb299e0b81da838520a8a5e475b8f4fd602410ec33010caff8a0ad155cd96710d973cd4229399d4b2b75e5c60c6b468e3a9332decb472fb_1280.jpg',
            category: 'clothing',
            description: 'Luxurious silk blouse that combines comfort with sophisticated style.',
            sizes: ['XS', 'S', 'M', 'L', 'XL'],
            featured: false
        },
        {
            id: 'c7',
            name: 'Knit Sweater',
            price: 129.99,
            originalPrice: 169.99,
            image: 'https://pixabay.com/get/gc3faf631e47e6b17824478c02a487986df1088195a4d270a0f44920bcd785651525f49c3b9f147f7619bc6a659543ed25566b31c36fb67b22063cb935cd38583_1280.jpg',
            category: 'clothing',
            description: 'Cozy knit sweater perfect for cooler weather. Soft and comfortable.',
            sizes: ['XS', 'S', 'M', 'L', 'XL'],
            featured: false
        },
        {
            id: 'c8',
            name: 'Professional Pants',
            price: 119.99,
            originalPrice: 149.99,
            image: 'https://pixabay.com/get/g821c5fc404d72b3693cd95ed4952d381bd01918a04cddcffadae221ec4ddf8c35657f3f55db4e87f53b7cf3d068cc5ec47979786ae29525355a44d69bbca7f51_1280.jpg',
            category: 'clothing',
            description: 'Tailored professional pants that offer both style and comfort for the workplace.',
            sizes: ['XS', 'S', 'M', 'L', 'XL'],
            featured: false
        }
    ],
    shoes: [
        {
            id: 's1',
            name: 'Designer High Heels',
            price: 249.99,
            originalPrice: 299.99,
            image: 'https://pixabay.com/get/gd439022ec949197b415a3b8c8e568bc3f8886ea50cba257d3f0f55b04cea9a1a2b9b5c1fae25302e26c48ff98c2c56c04d7c636d8bfc958840a76f240660dad0_1280.jpg',
            category: 'shoes',
            description: 'Elegant high heels that add sophistication to any outfit. Comfortable and stylish.',
            sizes: ['5', '6', '7', '8', '9', '10'],
            featured: true
        },
        {
            id: 's2',
            name: 'Casual Sneakers',
            price: 159.99,
            originalPrice: 199.99,
            image: 'https://pixabay.com/get/gc5775d695de9d17f784d8baa7b963fc6c06edad71d90f0b847e19a70f1141cb8b97c98fee85defadcfa45247798b18488949859123329d9176854c18d1bb9ed0_1280.jpg',
            category: 'shoes',
            description: 'Comfortable casual sneakers perfect for everyday wear. Stylish and versatile.',
            sizes: ['5', '6', '7', '8', '9', '10'],
            featured: true
        },
        {
            id: 's3',
            name: 'Leather Boots',
            price: 219.99,
            originalPrice: 269.99,
            image: 'https://pixabay.com/get/g9065d235c8acf2dc0a78d3b3fc4dc876b1d1053960665c34434310c339d5147092a96acd4b768821804be578b7a288f2c6ac21f72b49ad592b0f7f7caba3f0b9_1280.jpg',
            category: 'shoes',
            description: 'Premium leather boots that combine durability with style. Perfect for any season.',
            sizes: ['5', '6', '7', '8', '9', '10'],
            featured: false
        },
        {
            id: 's4',
            name: 'Ballet Flats',
            price: 129.99,
            originalPrice: 159.99,
            image: 'https://pixabay.com/get/g1f4fb0dfa7eebf70f43a892445ff05c0d549cb10956edb542772687478d429c6d4ab1a195fdd7f2531df634e031d3ac442ddf5c5227bb61f57a49a81f15166c0_1280.jpg',
            category: 'shoes',
            description: 'Classic ballet flats that offer comfort and elegance for daily wear.',
            sizes: ['5', '6', '7', '8', '9', '10'],
            featured: false
        },
        {
            id: 's5',
            name: 'Sport Shoes',
            price: 189.99,
            originalPrice: 229.99,
            image: 'https://pixabay.com/get/g187b0e2d1f15d35ca94c1728e7ce92a5d925641bcbb2186eeeebb409714c3c150ee1f02cfc5e436089273b69b0a3493cb5aceca68b8458dc6ee803a5b984e6ea_1280.jpg',
            category: 'shoes',
            description: 'High-performance sport shoes designed for active lifestyles.',
            sizes: ['5', '6', '7', '8', '9', '10'],
            featured: true
        },
        {
            id: 's6',
            name: 'Summer Sandals',
            price: 99.99,
            originalPrice: 129.99,
            image: 'https://pixabay.com/get/ga9f49b13d94ce8e3e9017abf1d0be691a4fa7c3f4c836fc5a1743d604af02574fa9f690b2d0dcc6b547e7bc622c16097ad598b5301f807484c68c36dbc2d51e5_1280.jpg',
            category: 'shoes',
            description: 'Comfortable summer sandals perfect for warm weather and casual outings.',
            sizes: ['5', '6', '7', '8', '9', '10'],
            featured: false
        }
    ],
    jewelry: [
        {
            id: 'j1',
            name: 'Gold Necklace',
            price: 399.99,
            originalPrice: 499.99,
            image: 'https://pixabay.com/get/g7c97127fedcd0224ce2e4298532b4c07fce3f1df2135ea2a0ba01a64c93209877d1b0e6ea619936eb0e7404b587bc0b73648df19db137031e5cbc4ca4c890c23_1280.jpg',
            category: 'jewelry',
            description: 'Elegant gold necklace that adds luxury to any outfit. Crafted with premium materials.',
            sizes: ['One Size'],
            type: 'necklaces',
            featured: true
        },
        {
            id: 'j2',
            name: 'Diamond Earrings',
            price: 599.99,
            originalPrice: 699.99,
            image: 'https://pixabay.com/get/g265baf3ea4ceade7a7e134314bebf51d706b15ac40f6bd5e86900a71ad19122064659f46fcb6be2586d6364aecc2f905810833d4d770d4655bdfac6ee2dc019c_1280.jpg',
            category: 'jewelry',
            description: 'Stunning diamond earrings that sparkle with every movement. Perfect for special occasions.',
            sizes: ['One Size'],
            type: 'earrings',
            featured: true
        },
        {
            id: 'j3',
            name: 'Silver Bracelet',
            price: 179.99,
            originalPrice: 219.99,
            image: 'https://pixabay.com/get/gdac77c69613e6bdc239c466b80243522f6a0fcb154a2413c52d8651703502d3bc9158f0f06050c3293eeec9f8f12de196f5d05f341a6d95d1913aada1c7ebb23_1280.jpg',
            category: 'jewelry',
            description: 'Delicate silver bracelet with intricate design. A timeless piece for everyday wear.',
            sizes: ['One Size'],
            type: 'bracelets',
            featured: false
        },
        {
            id: 'j4',
            name: 'Pearl Ring',
            price: 299.99,
            originalPrice: 359.99,
            image: 'https://pixabay.com/get/gf8ab5b426f7819b96274c6cc17ba40b2aa0daf9fc2deb8602a4b912a55581d8444c6d1a7153fe5c379b10d27b2194c4265e473ef2923a22d39d8f1ba8a118327_1280.jpg',
            category: 'jewelry',
            description: 'Classic pearl ring that exudes elegance and sophistication.',
            sizes: ['One Size'],
            type: 'rings',
            featured: true
        },
        {
            id: 'j5',
            name: 'Rose Gold Watch',
            price: 449.99,
            originalPrice: 529.99,
            image: 'https://pixabay.com/get/g8ae228d55592bd956cd51b118deba7dd3c54019d955696556ff583ae59468d6ca88cb5d56efeb2164741af88538348fb7b068e5e25b2fe886002a23c87904546_1280.jpg',
            category: 'jewelry',
            description: 'Luxurious rose gold watch that combines functionality with style.',
            sizes: ['One Size'],
            type: 'watches',
            featured: true
        },
        {
            id: 'j6',
            name: 'Vintage Brooch',
            price: 149.99,
            originalPrice: 189.99,
            image: 'https://pixabay.com/get/g40ae274ceb8450f9f27a99cd042b2af2d6d39096d4abef015df64d56e16f0e8836341e6e9894664e52fb0aaa8537fe9ad5e7114fe865f4267f4843a433352b1e_1280.jpg',
            category: 'jewelry',
            description: 'Beautiful vintage brooch that adds a classic touch to any outfit.',
            sizes: ['One Size'],
            type: 'brooches',
            featured: false
        }
    ]
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    updateCartCount();
    loadPageContent();
    setupEventListeners();
}

function setupEventListeners() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Close cart when clicking outside
    document.addEventListener('click', (e) => {
        const cartSidebar = document.getElementById('cartSidebar');
        const cartBtn = document.querySelector('.cart-btn');
        
        if (cartSidebar && cartSidebar.classList.contains('open') && 
            !cartSidebar.contains(e.target) && !cartBtn.contains(e.target)) {
            toggleCart();
        }
    });

    // Filter and sort functionality
    const sortSelect = document.getElementById('sortSelect');
    const sizeFilter = document.getElementById('sizeFilter');
    const typeFilter = document.getElementById('typeFilter');

    if (sortSelect) {
        sortSelect.addEventListener('change', filterAndSortProducts);
    }
    if (sizeFilter) {
        sizeFilter.addEventListener('change', filterAndSortProducts);
    }
    if (typeFilter) {
        typeFilter.addEventListener('change', filterAndSortProducts);
    }
}

function loadPageContent() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    switch (currentPage) {
        case 'index.html':
        case '':
            loadFeaturedProducts();
            break;
        case 'clothing.html':
            loadCategoryProducts('clothing');
            break;
        case 'shoes.html':
            loadCategoryProducts('shoes');
            break;
        case 'jewelry.html':
            loadCategoryProducts('jewelry');
            break;
        case 'product.html':
            loadProductDetails();
            break;
        case 'cart.html':
            loadCartPage();
            break;
    }
}

function loadFeaturedProducts() {
    const featuredContainer = document.getElementById('featuredProducts');
    if (!featuredContainer) return;

    const featuredProducts = [];
    
    // Get featured products from each category
    Object.values(products).forEach(categoryProducts => {
        featuredProducts.push(...categoryProducts.filter(p => p.featured));
    });

    renderProducts(featuredProducts, featuredContainer);
}

function loadCategoryProducts(category) {
    const productsContainer = document.getElementById(`${category}Products`);
    if (!productsContainer) return;

    const categoryProducts = products[category] || [];
    renderProducts(categoryProducts, productsContainer);
}

function renderProducts(productsToRender, container) {
    if (productsToRender.length === 0) {
        container.innerHTML = '<p class="text-center">No products found.</p>';
        return;
    }

    container.innerHTML = productsToRender.map(product => `
        <div class="product-card" onclick="viewProduct('${product.id}')">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-actions">
                    <button class="quick-add-btn" onclick="event.stopPropagation(); addToCart('${product.id}')" title="Add to Cart">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M12 5v14M5 12h14"></path>
                        </svg>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">
                    <span class="current-price">$${product.price}</span>
                    ${product.originalPrice > product.price ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
                </div>
            </div>
        </div>
    `).join('');
}

function filterAndSortProducts() {
    const currentPage = window.location.pathname.split('/').pop();
    let category = '';
    
    if (currentPage === 'clothing.html') category = 'clothing';
    else if (currentPage === 'shoes.html') category = 'shoes';
    else if (currentPage === 'jewelry.html') category = 'jewelry';
    
    if (!category) return;

    let filteredProducts = [...products[category]];
    
    // Apply filters
    const sizeFilter = document.getElementById('sizeFilter');
    const typeFilter = document.getElementById('typeFilter');
    
    if (sizeFilter && sizeFilter.value !== 'all') {
        filteredProducts = filteredProducts.filter(product => 
            product.sizes.includes(sizeFilter.value)
        );
    }
    
    if (typeFilter && typeFilter.value !== 'all') {
        filteredProducts = filteredProducts.filter(product => 
            product.type === typeFilter.value
        );
    }
    
    // Apply sorting
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        const sortValue = sortSelect.value;
        
        switch (sortValue) {
            case 'price-low':
                filteredProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filteredProducts.sort((a, b) => b.price - a.price);
                break;
            case 'newest':
                filteredProducts.sort((a, b) => b.id.localeCompare(a.id));
                break;
            default: // featured
                filteredProducts.sort((a, b) => b.featured - a.featured);
        }
    }
    
    const container = document.getElementById(`${category}Products`);
    renderProducts(filteredProducts, container);
}

function viewProduct(productId) {
    // Store product ID in localStorage for the product page
    localStorage.setItem('currentProduct', productId);
    window.location.href = 'product.html';
}

function loadProductDetails() {
    const productId = localStorage.getItem('currentProduct');
    if (!productId) {
        window.location.href = 'index.html';
        return;
    }
    
    // Find the product
    let product = null;
    for (const category of Object.values(products)) {
        product = category.find(p => p.id === productId);
        if (product) break;
    }
    
    if (!product) {
        window.location.href = 'index.html';
        return;
    }
    
    // Update page content
    document.getElementById('productTitle').textContent = product.name;
    document.getElementById('productName').textContent = product.name;
    document.getElementById('productPrice').textContent = `$${product.price}`;
    document.getElementById('productDescription').textContent = product.description;
    document.getElementById('mainProductImage').src = product.image;
    document.getElementById('mainProductImage').alt = product.name;
    
    // Update breadcrumb
    const categoryLink = document.getElementById('productCategory');
    categoryLink.textContent = product.category.charAt(0).toUpperCase() + product.category.slice(1);
    categoryLink.href = `${product.category}.html`;
    
    // Update original price if different
    const originalPriceElement = document.getElementById('originalPrice');
    if (product.originalPrice > product.price) {
        originalPriceElement.textContent = `$${product.originalPrice}`;
        originalPriceElement.style.display = 'inline';
    } else {
        originalPriceElement.style.display = 'none';
    }
    
    // Update size options
    const sizeSelect = document.getElementById('sizeSelect');
    sizeSelect.innerHTML = '<option value="">Select Size</option>';
    product.sizes.forEach(size => {
        sizeSelect.innerHTML += `<option value="${size}">${size}</option>`;
    });
    
    // Setup add to cart button
    const addToCartBtn = document.getElementById('addToCartBtn');
    addToCartBtn.onclick = () => addToCartFromProductPage(productId);
}

function addToCartFromProductPage(productId) {
    const sizeSelect = document.getElementById('sizeSelect');
    const quantity = parseInt(document.getElementById('quantity').value);
    
    if (sizeSelect.value === '') {
        alert('Please select a size');
        return;
    }
    
    addToCart(productId, sizeSelect.value, quantity);
}

function changeQuantity(change) {
    const quantityInput = document.getElementById('quantity');
    let currentValue = parseInt(quantityInput.value);
    let newValue = currentValue + change;
    
    if (newValue < 1) newValue = 1;
    
    quantityInput.value = newValue;
}

function addToCart(productId, size = '', quantity = 1) {
    // Find the product
    let product = null;
    for (const category of Object.values(products)) {
        product = category.find(p => p.id === productId);
        if (product) break;
    }
    
    if (!product) return;
    
    // Check if item already exists in cart
    const existingItemIndex = cart.findIndex(item => 
        item.id === productId && item.size === size
    );
    
    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += quantity;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image,
            size: size || product.sizes[0],
            quantity: quantity,
            category: product.category
        });
    }
    
    updateCartCount();
    updateCartSidebar();
    showCartAnimation();
    saveCartToStorage();
}

function removeFromCart(productId, size) {
    cart = cart.filter(item => !(item.id === productId && item.size === size));
    updateCartCount();
    updateCartSidebar();
    saveCartToStorage();
}

function updateCartItemQuantity(productId, size, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(productId, size);
        return;
    }
    
    const item = cart.find(item => item.id === productId && item.size === size);
    if (item) {
        item.quantity = newQuantity;
        updateCartCount();
        updateCartSidebar();
        saveCartToStorage();
    }
}

function updateCartCount() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cartCount');
    cartCountElements.forEach(element => {
        element.textContent = cartCount;
        element.style.display = cartCount > 0 ? 'flex' : 'none';
    });
}

function updateCartSidebar() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotalElement = document.getElementById('cartTotal');
    
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart"><p>Your cart is empty</p></div>';
        cartTotalElement.textContent = '0.00';
        return;
    }
    
    const cartHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price}</div>
                <div class="cart-item-size">Size: ${item.size}</div>
                <div class="cart-item-controls">
                    <button class="cart-qty-btn" onclick="updateCartItemQuantity('${item.id}', '${item.size}', ${item.quantity - 1})">-</button>
                    <span class="cart-item-quantity">${item.quantity}</span>
                    <button class="cart-qty-btn" onclick="updateCartItemQuantity('${item.id}', '${item.size}', ${item.quantity + 1})">+</button>
                    <button class="remove-item" onclick="removeFromCart('${item.id}', '${item.size}')" title="Remove item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M18 6L6 18M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    cartItemsContainer.innerHTML = cartHTML;
    
    // Calculate total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalElement.textContent = total.toFixed(2);
}

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    if (cartSidebar) {
        cartSidebar.classList.toggle('open');
        updateCartSidebar();
    }
}

function showCartAnimation() {
    const cartAnimation = document.getElementById('cartAnimation');
    if (cartAnimation) {
        cartAnimation.classList.add('animate');
        setTimeout(() => {
            cartAnimation.classList.remove('animate');
        }, 800);
    }
}

function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCartPage() {
    const cartPageContent = document.getElementById('cartPageContent');
    if (!cartPageContent) return;
    
    if (cart.length === 0) {
        cartPageContent.innerHTML = `
            <div class="empty-cart-page">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" class="empty-cart-icon">
                    <path d="M9 22C9.55228 22 10 21.5523 10 21C10 20.4477 9.55228 20 9 20C8.44772 20 8 20.4477 8 21C8 21.5523 8.44772 22 9 22Z"></path>
                    <path d="M20 22C20.5523 22 21 21.5523 21 21C21 20.4477 20.5523 20 20 20C19.4477 20 19 20.4477 19 21C19 21.5523 19.4477 22 20 22Z"></path>
                    <path d="M1 1H5L7.68 14.39C7.77144 14.8504 8.02191 15.264 8.38755 15.5583C8.75318 15.8526 9.2107 16.009 9.68 16H19.4C19.8693 16.009 20.3268 15.8526 20.6925 15.5583C21.0581 15.264 21.3086 14.8504 21.4 14.39L23 6H6"></path>
                </svg>
                <h2>Your cart is empty</h2>
                <p>Continue shopping to add items to your cart</p>
                <button class="continue-shopping-btn animated-btn" onclick="window.location.href='index.html'">
                    Continue Shopping
                </button>
            </div>
        `;
        return;
    }
    
    // Calculate totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 150 ? 0 : 15;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    // Render cart items for full page view
    const cartHTML = `
        <div class="cart-page-items">
            ${cart.map(item => `
                <div class="cart-page-item">
                    <div class="cart-page-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-page-item-details">
                        <h3>${item.name}</h3>
                        <p>Size: ${item.size}</p>
                        <div class="cart-page-item-price">$${item.price.toFixed(2)}</div>
                        <div class="cart-item-controls">
                            <button class="cart-qty-btn" onclick="updateCartItemQuantity('${item.id}', '${item.size}', ${item.quantity - 1})">-</button>
                            <span class="cart-item-quantity">${item.quantity}</span>
                            <button class="cart-qty-btn" onclick="updateCartItemQuantity('${item.id}', '${item.size}', ${item.quantity + 1})">+</button>
                        </div>
                    </div>
                    <div class="cart-page-item-actions">
                        <div class="cart-page-item-total">$${(item.price * item.quantity).toFixed(2)}</div>
                        <button class="remove-item animated-btn" onclick="removeFromCart('${item.id}', '${item.size}')" title="Remove item">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path d="M18 6L6 18M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            `).join('')}
        </div>
        <div class="cart-page-total">
            <h2>Order Summary</h2>
            <div class="total-breakdown">
                <span>Subtotal:</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="total-breakdown">
                <span>Shipping:</span>
                <span>${shipping === 0 ? 'Free' : '$' + shipping.toFixed(2)}</span>
            </div>
            <div class="total-breakdown">
                <span>Tax:</span>
                <span>$${tax.toFixed(2)}</span>
            </div>
            <div class="total-final">
                <span>Total:</span>
                <span>$${total.toFixed(2)}</span>
            </div>
            <button class="checkout-btn animated-btn" onclick="proceedToCheckout()">Proceed to Checkout</button>
        </div>
    `;
    
    cartPageContent.innerHTML = cartHTML;
}

function proceedToCheckout() {
    alert('Checkout functionality would redirect to payment processing.\n\nTotal items: ' + cart.length + '\nTotal amount: $' + cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2));
}

// Search functionality (basic implementation)
function performSearch(query) {
    if (!query) return [];
    
    const allProducts = [];
    Object.values(products).forEach(categoryProducts => {
        allProducts.push(...categoryProducts);
    });
    
    return allProducts.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
    );
}

// Utility functions
function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Initialize cart from localStorage on page load
function initializeCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Call initialize cart on load
initializeCart();

// Initialize page-specific functionality
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    
    // Load cart page if on cart page
    if (window.location.pathname.includes('cart.html')) {
        loadCartPage();
    }
    
    // Update cart count when cart changes
    window.addEventListener('storage', function(e) {
        if (e.key === 'cart') {
            cart = JSON.parse(e.newValue || '[]');
            updateCartCount();
            if (window.location.pathname.includes('cart.html')) {
                loadCartPage();
            }
        }
    });
});

// Login Modal Functions
function showLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

function loginWithGoogle() {
    // Placeholder for Google OAuth integration
    alert('Google login would be implemented here with OAuth 2.0');
    closeLoginModal();
}

function loginWithApple() {
    // Placeholder for Apple Sign In integration
    alert('Apple Sign In would be implemented here with Apple ID service');
    closeLoginModal();
}

function showSignupModal() {
    // For now, just switch to signup text
    const modalTitle = document.querySelector('#loginModal .modal-header h2');
    const submitBtn = document.querySelector('#loginModal .login-submit-btn');
    const footerText = document.querySelector('#loginModal .login-footer p');
    
    if (modalTitle) modalTitle.textContent = 'Sign Up for OurClot';
    if (submitBtn) submitBtn.textContent = 'Sign Up';
    if (footerText) footerText.innerHTML = 'Already have an account? <a href="#" onclick="showLoginModal()">Sign in</a>';
}

// Contact and Info Modal Functions
function showContactModal() {
    alert('Contact us at: support@ourclot.com\nPhone: +1 (555) 123-4567\nWhatsApp: +1 (555) 123-4567');
}

function showSizeGuideModal() {
    alert('Size Guide:\n\nClothing:\nXS: 32-34 inches\nS: 34-36 inches\nM: 36-38 inches\nL: 38-40 inches\nXL: 40-42 inches\n\nShoes:\n5-10 US sizes available\n\nJewelry:\nMost items are one size fits all');
}

function showShippingModal() {
    alert('Shipping Information:\n\n• Free shipping on orders over $150\n• Standard delivery: 5-7 business days\n• Express delivery: 2-3 business days\n• International shipping available\n• Tracking provided for all orders');
}

function showReturnsModal() {
    alert('Returns Policy:\n\n• 30-day return window\n• Items must be in original condition\n• Free returns for defective items\n• Return shipping may apply\n• Contact us to initiate returns');
}

function showFAQModal() {
    alert('Frequently Asked Questions:\n\nQ: How do I track my order?\nA: Check your email for tracking information\n\nQ: What payment methods do you accept?\nA: Credit cards, PayPal, Apple Pay, Google Pay\n\nQ: Do you ship internationally?\nA: Yes, worldwide shipping available\n\nQ: How do I change my order?\nA: Contact us within 24 hours');
}

// Newsletter subscription
document.addEventListener('DOMContentLoaded', function() {
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            if (email) {
                alert(`Thank you for subscribing to OurClot newsletter!\nEmail: ${email}`);
                this.reset();
            }
        });
    });
});

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    const modal = document.getElementById('loginModal');
    if (modal && e.target === modal) {
        closeLoginModal();
    }
});

// ESC key to close modal
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeLoginModal();
    }
});
