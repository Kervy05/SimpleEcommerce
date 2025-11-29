const products = [
    {
        id: 1,
        name: "Aesthetic T-Shirt",
        price: 599.00,
        image: "image/tshirt.jpg",
        description: "High quality fabric with a clean, aesthetic look. Perfect for everyday wear with superior comfort and durability."
    },
    {
        id: 2,
        name: "Minimalist Tumbler",
        price: 199.00,
        image: "image/thumbler.jpg",
        description: "Keeps drinks hot for 12 hours and cold for 24 hours. Durable and eco-friendly design with sleek appearance."
    },
    {
        id: 3,
        name: "Cat Lover's Cup",
        price: 159.00,
        image: "image/cup.jpg",
        description: "Perfect for cat lovers who enjoy cozy and aesthetic designs. Ceramic material with heat-resistant handle."
    },
    {
        id: 4,
        name: "Casual Shoes",
        price: 1299.00,
        image: "image/shoes.jpg",
        description: "Everyday comfort with a sleek modern look. Breathable materials and excellent arch support for all-day wear."
    },
    {
        id: 5,
        name: "Women's Sneakers",
        price: 1499.00,
        image: "image/shoesgirl.jpg",
        description: "Trendy sneakers designed for comfort and style. Perfect for casual outings and everyday activities."
    },
    {
        id: 6,
        name: "Cozy Slippers",
        price: 299.00,
        image: "image/slippers.jpg",
        description: "Soft, warm, and perfect for relaxing at home. Anti-slip sole for safety on all floor types."
    }
];

let cart = [];

document.addEventListener('DOMContentLoaded', function() {
    displayProducts();
    setupEventListeners();
    updateCartCount();
});

function displayProducts() {
    const productGrid = document.querySelector('.product-grid');
    if (!productGrid) return;
    
    productGrid.innerHTML = '';
    products.forEach(product => {
        const productCard = createProductCard(product);
        productGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <div class="product-info">
            <h3>${product.name}</h3>
            <p class="price">₱${product.price.toFixed(2)}</p>
            <p>${product.description.substring(0, 50)}...</p>
            <div class="button-group">
                <button class="btn-view-details" data-id="${product.id}">View Details</button>
                <button class="btn-add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        </div>
    `;
    return card;
}

function setupEventListeners() {
    document.addEventListener('click', function(event) {
        if (event.target.classList.contains('btn-view-details')) {
            openProductModal(parseInt(event.target.dataset.id));
        }
        if (event.target.classList.contains('btn-add-to-cart')) {
            addToCart(parseInt(event.target.dataset.id));
        }
    });
    
    document.addEventListener('click', function(event) {
        if (event.target.classList.contains('close-modal')) {
            closeModal();
        }
    });
    
    document.addEventListener('click', function(event) {
        const modal = document.getElementById('product-modal');
        if (event.target === modal) {
            closeModal();
        }
    });
}

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    let modal = document.getElementById('product-modal');
    if (!modal) {
        modal = createModal();
        document.body.appendChild(modal);
    }
    
    const modalContent = modal.querySelector('.modal-content');
    modalContent.innerHTML = `
        <span class="close-modal">&times;</span>
        <div class="modal-body">
            <img src="${product.image}" alt="${product.name}" class="modal-image">
            <div class="modal-details">
                <h2>${product.name}</h2>
                <p class="modal-price">₱${product.price.toFixed(2)}</p>
                <p class="modal-description">${product.description}</p>
                <button class="btn-modal-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    
    modalContent.querySelector('.btn-modal-cart').addEventListener('click', function() {
        addToCart(parseInt(this.dataset.id));
        closeModal();
    });
}

function createModal() {
    const modal = document.createElement('div');
    modal.id = 'product-modal';
    modal.className = 'modal';
    modal.innerHTML = `<div class="modal-content"></div>`;
    return modal;
}

function closeModal() {
    const modal = document.getElementById('product-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingCartItem = cart.find(item => item.id === productId);
    
    if (existingCartItem) {
        existingCartItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartCount();
    showCartNotification(product.name);
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    let cartCountElement = document.querySelector('.cart-count');
    
    if (!cartCountElement) {
        const nav = document.querySelector('nav');
        if (nav) {
            cartCountElement = document.createElement('span');
            cartCountElement.className = 'cart-count';
            nav.appendChild(cartCountElement);
        }
    }
    
    if (cartCountElement) {
        cartCountElement.textContent = totalItems > 0 ? totalItems : '';
        cartCountElement.style.display = totalItems > 0 ? 'inline-block' : 'none';
    }
    
    console.log('Cart updated:', cart);
    console.log('Total items:', totalItems);
}

function showCartNotification(productName) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = `✓ ${productName} added to cart!`;
    document.body.appendChild(notification);
    notification.style.display = 'block';
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function getCart() {
    return cart;
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
}

function clearCart() {
    cart = [];
    updateCartCount();
    console.log('Cart cleared');
}
