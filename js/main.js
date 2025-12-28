let cart = [];
let filteredProducts = [...products];
let selectedProduct = null;
let selectedSize = null;
let selectedColor = 'Noir';

const WHATSAPP_NUMBER = '237600000000';

function orderViaWhatsApp(productId, size = null) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    let message = `Bonjour! Je suis intéressé par:\n\n`;
    message += `📦 *${product.name}*\n`;
    message += `💰 Prix: ${product.price.toLocaleString('fr-FR')} FCFA\n`;
    if (size) {
        message += `👟 Taille: ${size}\n`;
    }
    message += `\nJe voudrais commander ce produit.`;
    
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

function renderProducts(productsToRender = products) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        const sizeBadges = product.sizes.slice(0, 5).map(size => 
            `<span class="size-badge">${size}</span>`
        ).join('');
        
        const moreSizes = product.sizes.length > 5 ? 
            `<span class="size-badge">+${product.sizes.length - 5}</span>` : '';

        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <span class="product-emoji-fallback" style="display: none; font-size: 80px;">${product.emoji}</span>
                ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
            </div>
            <div class="product-info">
                <div class="product-category">${getCategoryName(product.category)}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-sizes">
                    ${sizeBadges}
                    ${moreSizes}
                </div>
                <div class="product-footer">
                    <div class="product-price">${product.price.toLocaleString('fr-FR')} FCFA</div>
                    <div class="product-actions">
                        <button class="add-to-cart-btn" onclick="event.stopPropagation(); openProductModal(${product.id})">
                            Ajouter
                        </button>
                        <button class="whatsapp-btn" onclick="event.stopPropagation(); orderViaWhatsApp(${product.id})" title="Commander via WhatsApp">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        productCard.addEventListener('click', () => openProductModal(product.id));
        productsGrid.appendChild(productCard);
    });
}

function getCategoryName(category) {
    const categories = {
        'classique': 'Classique',
        'sneaker': 'Sneaker',
        'ville': 'Ville',
        'decontracte': 'Décontracté'
    };
    return categories[category] || category;
}

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    selectedProduct = product;
    selectedSize = product.sizes[0];
    selectedColor = 'Noir';
    
    const modalEmoji = document.getElementById('modalEmoji');
    modalEmoji.innerHTML = `<img src="${product.image}" alt="${product.name}" onerror="this.style.display='none'; this.parentElement.innerHTML='<span style=\\'font-size: 150px;\\'>${product.emoji}</span>';">`;
    document.getElementById('modalCategory').textContent = getCategoryName(product.category);
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalPrice').textContent = `${product.price.toLocaleString('fr-FR')} FCFA`;
    document.getElementById('modalDescription').textContent = product.description;
    
    const sizeOptions = document.getElementById('sizeOptions');
    sizeOptions.innerHTML = product.sizes.map(size => 
        `<button class="size-option ${size === selectedSize ? 'active' : ''}" data-size="${size}">${size}</button>`
    ).join('');
    
    document.querySelectorAll('.color-option').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.color === selectedColor) {
            btn.classList.add('active');
        }
    });
    
    document.getElementById('productModal').classList.add('active');
}

function closeProductModal() {
    document.getElementById('productModal').classList.remove('active');
    selectedProduct = null;
    selectedSize = null;
    selectedColor = 'Noir';
}

function addToCartFromModal() {
    if (!selectedProduct || !selectedSize) return;
    
    const existingItem = cart.find(item => 
        item.id === selectedProduct.id && 
        item.size === selectedSize && 
        item.color === selectedColor
    );
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...selectedProduct,
            size: selectedSize,
            color: selectedColor,
            quantity: 1
        });
    }
    
    updateCart();
    closeProductModal();
    showNotification('Produit ajouté au panier!');
}

function addToCart(productId) {
    openProductModal(productId);
}

function removeFromCart(productId, size) {
    cart = cart.filter(item => !(item.id === productId && item.size === size));
    updateCart();
}

function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart"><p>Votre panier est vide</p></div>';
        cartTotal.textContent = '0 FCFA';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}" onerror="this.style.display='none'; this.parentElement.innerHTML='${item.emoji}';">
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-size">Taille: ${item.size} | Couleur: ${item.color || 'Noir'}</div>
                <div class="cart-item-price">${item.price.toLocaleString('fr-FR')} FCFA x ${item.quantity}</div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id}, ${item.size})">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `${total.toLocaleString('fr-FR')} FCFA`;
}

function filterProducts() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const sizeFilter = document.getElementById('sizeFilter').value;
    const priceFilter = document.getElementById('priceFilter').value;
    
    filteredProducts = products.filter(product => {
        let matches = true;
        
        if (categoryFilter !== 'all' && product.category !== categoryFilter) {
            matches = false;
        }
        
        if (sizeFilter !== 'all') {
            const [minSize, maxSize] = sizeFilter.split('-').map(Number);
            const hasSize = product.sizes.some(size => {
                if (maxSize) {
                    return size >= minSize && size <= maxSize;
                } else {
                    return size >= minSize;
                }
            });
            if (!hasSize) matches = false;
        }
        
        if (priceFilter !== 'all') {
            if (priceFilter === '0-50' && product.price > 5000) matches = false;
            if (priceFilter === '50-100' && (product.price < 5000 || product.price > 8000)) matches = false;
            if (priceFilter === '100+' && product.price < 8000) matches = false;
        }
        
        return matches;
    });
    
    renderProducts(filteredProducts);
}

function searchProducts(query) {
    if (!query.trim()) {
        renderProducts(filteredProducts);
        return;
    }
    
    const searchQuery = query.toLowerCase();
    const searchResults = filteredProducts.filter(product => 
        product.name.toLowerCase().includes(searchQuery) ||
        product.description.toLowerCase().includes(searchQuery) ||
        product.category.toLowerCase().includes(searchQuery)
    );
    
    renderProducts(searchResults);
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

function openCheckoutModal() {
    const checkoutModal = document.getElementById('checkoutModal');
    const orderItems = document.getElementById('orderItems');
    const orderSubtotal = document.getElementById('orderSubtotal');
    const orderTotal = document.getElementById('orderTotal');
    
    orderItems.innerHTML = cart.map(item => `
        <div class="order-item">
            <div class="order-item-image">
                <img src="${item.image}" alt="${item.name}" onerror="this.style.display='none'; this.parentElement.innerHTML='<span style=\\'font-size: 32px;\\'>${item.emoji}</span>';">
            </div>
            <div class="order-item-info">
                <div class="order-item-name">${item.name}</div>
                <div class="order-item-details">Taille: ${item.size} | Couleur: ${item.color || 'Noir'} | Qté: ${item.quantity}</div>
                <div class="order-item-price">${(item.price * item.quantity).toLocaleString('fr-FR')} FCFA</div>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    orderSubtotal.textContent = `${total.toLocaleString('fr-FR')} FCFA`;
    orderTotal.textContent = `${total.toLocaleString('fr-FR')} FCFA`;
    
    checkoutModal.classList.add('active');
    document.getElementById('cartSidebar').classList.remove('active');
    document.getElementById('cartOverlay').classList.remove('active');
}

function closeCheckoutModal() {
    document.getElementById('checkoutModal').classList.remove('active');
    document.getElementById('checkoutForm').reset();
}

function validateOrder(formData) {
    const orderNumber = 'PS' + Date.now().toString().slice(-8);
    const orderDate = new Date().toLocaleDateString('fr-FR');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const orderDetails = {
        orderNumber,
        date: orderDate,
        customer: {
            name: formData.get('fullName'),
            phone: formData.get('phone'),
            email: formData.get('email'),
            city: formData.get('city'),
            district: formData.get('district'),
            address: formData.get('address'),
            notes: formData.get('notes')
        },
        items: cart.map(item => ({
            name: item.name,
            size: item.size,
            color: item.color,
            quantity: item.quantity,
            price: item.price
        })),
        total: total
    };
    
    console.log('Commande validée:', orderDetails);
    
    closeCheckoutModal();
    cart = [];
    updateCart();
    
    showNotification(`Commande ${orderNumber} confirmée! Nous vous contacterons bientôt.`);
    
    setTimeout(() => {
        alert(`✅ Commande confirmée!\n\nNuméro: ${orderNumber}\nDate: ${orderDate}\nClient: ${orderDetails.customer.name}\nTéléphone: ${orderDetails.customer.phone}\nTotal: ${total.toLocaleString('fr-FR')} FCFA\n\nVous recevrez un appel de confirmation sous peu.\nPaiement à la livraison.`);
    }, 500);
}

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    
    const searchBtn = document.getElementById('searchBtn');
    const searchOverlay = document.getElementById('searchOverlay');
    const searchClose = document.getElementById('searchClose');
    const searchInput = document.getElementById('searchInput');
    
    searchBtn.addEventListener('click', () => {
        searchOverlay.classList.add('active');
        searchInput.focus();
    });
    
    searchClose.addEventListener('click', () => {
        searchOverlay.classList.remove('active');
        searchInput.value = '';
        searchProducts('');
    });
    
    searchInput.addEventListener('input', (e) => {
        searchProducts(e.target.value);
    });
    
    const cartBtn = document.getElementById('cartBtn');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartClose = document.getElementById('cartClose');
    const cartOverlay = document.getElementById('cartOverlay');
    
    cartBtn.addEventListener('click', () => {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
    });
    
    cartClose.addEventListener('click', () => {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
    });
    
    cartOverlay.addEventListener('click', () => {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
    });
    
    const categoryFilter = document.getElementById('categoryFilter');
    const sizeFilter = document.getElementById('sizeFilter');
    const priceFilter = document.getElementById('priceFilter');
    
    categoryFilter.addEventListener('change', filterProducts);
    sizeFilter.addEventListener('change', filterProducts);
    priceFilter.addEventListener('change', filterProducts);
    
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const headerOffset = 70;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('Message envoyé avec succès!');
        contactForm.reset();
    });
    
    const checkoutButton = document.querySelector('.checkout-button');
    checkoutButton.addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification('Votre panier est vide!');
            return;
        }
        openCheckoutModal();
    });
    
    const productModal = document.getElementById('productModal');
    const modalClose = document.getElementById('modalClose');
    const modalAddToCart = document.getElementById('modalAddToCart');
    
    modalClose.addEventListener('click', closeProductModal);
    
    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) {
            closeProductModal();
        }
    });
    
    modalAddToCart.addEventListener('click', addToCartFromModal);
    
    const modalWhatsAppBtn = document.getElementById('modalWhatsAppBtn');
    modalWhatsAppBtn.addEventListener('click', () => {
        if (!selectedSize) {
            showNotification('Veuillez sélectionner une taille');
            return;
        }
        orderViaWhatsApp(selectedProduct.id, selectedSize);
        closeProductModal();
    });
    
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('size-option')) {
            document.querySelectorAll('.size-option').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            selectedSize = parseInt(e.target.dataset.size);
        }
        
        if (e.target.classList.contains('color-option')) {
            document.querySelectorAll('.color-option').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            selectedColor = e.target.dataset.color;
        }
    });
    
    const checkoutModal = document.getElementById('checkoutModal');
    const checkoutClose = document.getElementById('checkoutClose');
    const checkoutForm = document.getElementById('checkoutForm');
    
    checkoutClose.addEventListener('click', closeCheckoutModal);
    
    checkoutModal.addEventListener('click', (e) => {
        if (e.target === checkoutModal) {
            closeCheckoutModal();
        }
    });
    
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(checkoutForm);
        validateOrder(formData);
    });
});

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
