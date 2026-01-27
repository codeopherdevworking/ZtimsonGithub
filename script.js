// Navigation scroll effect (only if guitarNav exists)
const guitarNav = document.getElementById('guitarNav');
let lastScroll = 0;
if (guitarNav) {
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 100) guitarNav.classList.add('scrolled');
        else guitarNav.classList.remove('scrolled');
        lastScroll = currentScroll;
    });
}

// Social Media Bubbles Toggle
const socialToggle = document.getElementById('socialToggle');
const socialMenu = document.getElementById('socialMenu');

if (socialToggle && socialMenu) {
    socialToggle.addEventListener('click', () => {
        socialToggle.classList.toggle('active');
        socialMenu.classList.toggle('active');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.social-bubbles-container')) {
            socialToggle.classList.remove('active');
            socialMenu.classList.remove('active');
        }
    });
}

// Smooth scroll for navigation links (only for in-page hash links)
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href') || '';
        // Only intercept fragment/hash links (e.g. '#banda')
        if (href.startsWith('#')) {
            e.preventDefault();
            const targetSection = document.querySelector(href);
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 100;
                window.scrollTo({ top: offsetTop, behavior: 'smooth' });
            }
        }
        // otherwise let normal navigation occur (e.g. store.html)
    });
});

// Video background setup
const heroVideo = document.getElementById('heroVideo');
if (heroVideo) {
    // Cuando agregues el video, simplemente actualiza el src en el HTML
    // El video se reproducirá automáticamente en loop
    heroVideo.addEventListener('loadeddata', () => {
        console.log('Video cargado correctamente');
    });
}

// Animate elements on scroll
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -80px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll('.section, .integrante-card, .fecha-item, .video-card, .presentacion-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
});

// Guitar pickups interaction with sound effect simulation
document.querySelectorAll('.pickup').forEach((pickup, index) => {
    pickup.addEventListener('click', () => {
        // Visual feedback
        pickup.style.transform = 'scale(1.2)';
        setTimeout(() => {
            pickup.style.transform = 'scale(1)';
        }, 200);
        
        // Vibrate strings
        document.querySelectorAll('.string').forEach((string, stringIndex) => {
            if (stringIndex === index || index === 2) {
                string.style.animation = 'none';
                setTimeout(() => {
                    string.style.animation = 'stringVibrate 0.3s ease-in-out 3';
                }, 10);
            }
        });
        
        console.log(`Pickup ${index + 1} activado`);
    });
});

// Newsletter form submission (only if form exists)
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.querySelector('.newsletter-input');
        const email = emailInput.value;
        if (email) {
            const button = document.querySelector('.newsletter-button');
            button.textContent = '¡Suscrito!';
            button.style.background = 'var(--primary-gold)';
            button.style.color = 'var(--black)';
            setTimeout(() => {
                button.textContent = 'Suscribirse';
                button.style.background = 'var(--black)';
                button.style.color = 'var(--gold-light)';
                emailInput.value = '';
            }, 2000);
        }
    });
}

// Videos are now embedded YouTube iframes - no click handler needed

// Gira button click handler -> Fecha button
document.querySelectorAll('.fecha-button').forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        
        // Add ripple effect
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.background = 'var(--primary-gold)';
        ripple.style.borderRadius = '50%';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s ease-out';
        
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
        
        console.log('Reservar entrada');
    });
});

// Parallax effect for hero section (removed - no content to parallax)
// Video plays automatically in loop

// Stats counter animation
const animateCounter = (element, target) => {
    let current = 0;
    const increment = target / 60;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 25);
};

// Observe stats for counter animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('.stat-number');
            const targetValue = parseInt(statNumber.textContent);
            animateCounter(statNumber, targetValue);
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat').forEach(stat => {
    statsObserver.observe(stat);
});

// Smoke effect enhancement
const createAdditionalSmoke = () => {
    const smokeContainer = document.querySelector('.smoke-container');
    if (!smokeContainer) return;
    
    setInterval(() => {
        const smoke = document.createElement('div');
        smoke.className = 'smoke';
        smoke.style.left = Math.random() * 100 + '%';
        smoke.style.bottom = '-150px';
        smoke.style.animationDuration = (15 + Math.random() * 10) + 's';
        smoke.style.animationDelay = '0s';
        
        smokeContainer.appendChild(smoke);
        
        setTimeout(() => {
            smoke.remove();
        }, 25000);
    }, 8000);
};

// Nav link hover effect with string vibration
document.querySelectorAll('.nav-link').forEach((link, index) => {
    link.addEventListener('mouseenter', () => {
        const strings = document.querySelectorAll('.string');
        const targetString = strings[index % strings.length];
        
        if (targetString) {
            targetString.style.animation = 'none';
            setTimeout(() => {
                targetString.style.animation = 'stringVibrate 0.5s ease-in-out 2';
            }, 10);
        }
    });
});

// Add ripple animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(20);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('Ztimson website loaded - Black & Gold Edition');
    createAdditionalSmoke();
    
    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Cursor trail effect (optional - gold particles)
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Add golden glow to cursor on interactive elements
document.querySelectorAll('a, button, .integrante-card, .video-card, .fecha-item, .presentacion-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        document.body.style.cursor = 'pointer';
    });
    
    el.addEventListener('mouseleave', () => {
        document.body.style.cursor = 'default';
    });
});

// ==================== TIENDA / CARRITO ====================

const products = [
    { id: 'p1', name: 'Camiseta Ztimson - Negra', price: 25.00, desc: 'Camiseta oficial negra (S/M/L)', img: 'polo.jpg' },
    { id: 'p2', name: 'Camiseta Ztimson - Blanca', price: 25.00, desc: 'Camiseta oficial blanca (S/M/L)', img: 'polo.jpg' },
    { id: 'p3', name: 'Camiseta Burlesque', price: 28.00, desc: 'Edición Burlesque - diseño exclusivo', img: 'polo.jpg' },
    { id: 'p4', name: 'Llavero metálico', price: 3.50, desc: 'Llavero oficial con logo', img: 'polo.jpg' }
];

let cart = {};
try {
    const stored = localStorage.getItem('zt_cart');
    if (stored) cart = JSON.parse(stored);
} catch (e) {
    console.warn('Cart reset due to corruption');
    localStorage.removeItem('zt_cart');
}

const formatPrice = (v) => '$' + v.toFixed(2);

function saveCart() { localStorage.setItem('zt_cart', JSON.stringify(cart)); }

function renderProducts() {
    const container = document.getElementById('productsContainer');
    if (!container) return;
    container.innerHTML = '';
    products.forEach(p => {
        const el = document.createElement('div');
        el.className = 'product-card';
        el.innerHTML = `
            <div class="product-media"><img class="product-image" src="${p.img}" alt="${p.name}"></div>
            <h3 class="product-title">${p.name}</h3>
            <p class="product-desc">${p.desc}</p>
            <div class="product-bottom">
                <span class="product-price">${formatPrice(p.price)}</span>
                <button class="btn btn-primary add-to-cart" data-id="${p.id}">Añadir</button>
            </div>
        `;
        container.appendChild(el);
    });
    attachProductHandlers();
}

function attachProductHandlers() {
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.onclick = (e) => {
            e.preventDefault();
            const id = btn.getAttribute('data-id');
            addToCart(id, 1);
            btn.classList.add('added');
            btn.textContent = 'Añadido';
            setTimeout(() => {
                btn.classList.remove('added');
                btn.textContent = 'Añadir';
            }, 900);
        };
    });
}

function addToCart(id, qty = 1) {
    if (!id) return;
    if (!cart[id]) cart[id] = 0;
    cart[id] += qty;
    saveCart();
    renderCartItems();
    updateBadges();
}

function removeFromCart(id) {
    if (cart[id]) delete cart[id];
    saveCart();
    renderCartItems();
    updateBadges();
}

function updateQty(id, delta) {
    if (!cart[id]) return;
    cart[id] += delta;
    if (cart[id] <= 0) delete cart[id];
    saveCart();
    renderCartItems();
    updateBadges();
}

function clearCart() {
    cart = {};
    saveCart();
    renderCartItems();
    updateBadges();
}

function renderCartItems() {
    const container = document.getElementById('cartItems');
    if (!container) return;
    container.innerHTML = '';
    const ids = Object.keys(cart);
    
    if (ids.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:#a0906a;padding:20px;">Tu carrito está vacío</p>';
        updateTotal();
        return;
    }

    let total = 0;
    ids.forEach(id => {
        const p = products.find(x => x.id === id);
        if (!p) return;
        const qty = cart[id];
        const subtotal = p.price * qty;
        total += subtotal;
        
        const el = document.createElement('div');
        el.className = 'cart-item';
        el.innerHTML = `
            <img class="cart-thumb" src="${p.img}" alt="${p.name}">
            <div class="cart-item-info">
                <strong>${p.name}</strong>
                <div class="cart-item-meta">${formatPrice(p.price)}</div>
            </div>
            <div class="cart-item-actions">
                <div class="qty-controls">
                    <button class="qty-btn" onclick="updateQty('${id}',-1)">−</button>
                    <span class="qty-label">${qty}</span>
                    <button class="qty-btn" onclick="updateQty('${id}',1)">+</button>
                </div>
                <div class="cart-item-right">
                    <span class="cart-item-sub">${formatPrice(subtotal)}</span>
                    <button class="btn remove-item" onclick="removeFromCart('${id}')">Quitar</button>
                </div>
            </div>
        `;
        container.appendChild(el);
    });
    updateTotal(total);
}

function updateTotal(amt = 0) {
    const el = document.getElementById('cartTotal');
    if (el) el.textContent = formatPrice(amt);
}

function updateBadges() {
    const count = Object.values(cart).reduce((a,b) => a + b, 0);
    const badge1 = document.getElementById('cartCount');
    const badge2 = document.getElementById('cartCountBadge');
    if (badge1) badge1.textContent = count;
    if (badge2) badge2.textContent = count;
}

function openCart() {
    const panel = document.getElementById('cartPanel');
    const overlay = document.getElementById('cartOverlay');
    const toggleBtn = document.getElementById('cartToggleBtn');
    if (!panel) return;
    panel.classList.add('open');
    if (overlay) overlay.classList.add('visible');
    if (toggleBtn) toggleBtn.classList.add('hidden');
}

function closeCart() {
    const panel = document.getElementById('cartPanel');
    const overlay = document.getElementById('cartOverlay');
    const toggleBtn = document.getElementById('cartToggleBtn');
    if (!panel) return;
    panel.classList.remove('open');
    if (overlay) overlay.classList.remove('visible');
    if (toggleBtn) toggleBtn.classList.remove('hidden');
}

// INIT on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('productsContainer')) {
        renderProducts();
        renderCartItems();
        updateBadges();

        // Cart drawer handlers
        const toggleBtn = document.getElementById('cartToggleBtn');
        const closeBtn = document.getElementById('closeCartBtn');
        const overlay = document.getElementById('cartOverlay');
        const clearBtn = document.getElementById('clearCartButton');
        const checkoutBtn = document.getElementById('checkoutButton');

        if (toggleBtn) toggleBtn.onclick = () => openCart();
        if (closeBtn) closeBtn.onclick = () => closeCart();
        if (overlay) overlay.onclick = () => closeCart();
        if (clearBtn) clearBtn.onclick = () => {
            if (confirm('¿Vaciar carrito?')) clearCart();
        };
        if (checkoutBtn) checkoutBtn.onclick = showCheckout;

        // Checkout handlers
        const backBtn = document.getElementById('backToCart');
        const submitBtn = document.getElementById('submitOrder');
        const confirmBtn = document.getElementById('closeConfirmation');

        if (backBtn) backBtn.onclick = () => hideCheckout();
        if (submitBtn) submitBtn.onclick = processOrder;
        if (confirmBtn) confirmBtn.onclick = () => {
            hideCheckout();
            closeCart();
            document.getElementById('orderConfirmation').classList.add('hidden');
        };
    }
});

function showCheckout() {
    const form = document.getElementById('checkoutForm');
    if (form) {
        form.classList.remove('hidden');
        closeCart();
    }
}

function hideCheckout() {
    const form = document.getElementById('checkoutForm');
    if (form) form.classList.add('hidden');
}

function processOrder() {
    const name = document.getElementById('buyerName').value.trim();
    const email = document.getElementById('buyerEmail').value.trim();
    const addr = document.getElementById('buyerAddress').value.trim();
    
    if (!name || !email || !addr) {
        alert('Por favor completa los campos obligatorios.');
        return;
    }

    const btn = document.getElementById('submitOrder');
    btn.disabled = true;
    btn.textContent = 'Procesando...';

    setTimeout(() => {
        const orderId = 'ZTM-' + Math.floor(Math.random() * 900000 + 100000);
        const conf = document.getElementById('orderConfirmation');
        const text = document.getElementById('orderNumberText');
        if (text) text.textContent = `Número de pedido: ${orderId}`;
        if (conf) conf.classList.remove('hidden');
        
        hideCheckout();
        clearCart();
        
        btn.disabled = false;
        btn.textContent = 'Completar compra';
        document.getElementById('buyerName').value = '';
        document.getElementById('buyerEmail').value = '';
        document.getElementById('buyerAddress').value = '';
        document.getElementById('buyerCity').value = '';
        document.getElementById('buyerZip').value = '';
    }, 1500);
}

// ==================== END TIENDA ====================
