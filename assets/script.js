const products = [
  { id: 'kb-01', name: 'Apex Pro Mechanical Keyboard', price: 179.99, category: 'Keyboards', emoji: '⌨️', image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop' },
  { id: 'kb-02', name: 'KeyLite Wireless 75%', price: 129.00, category: 'Keyboards', emoji: '⌨️', image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=300&fit=crop' },
  { id: 'ms-01', name: 'GlideX Ergonomic Mouse', price: 59.99, category: 'Mice', emoji: '🖱️', image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=300&fit=crop' },
  { id: 'ms-02', name: 'Viper Pro Gaming Mouse', price: 79.99, category: 'Mice', emoji: '🖱️', image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400&h=300&fit=crop' },
  { id: 'hs-01', name: 'Nova Surround Headset', price: 149.50, category: 'Headsets', emoji: '🎧', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop' },
  { id: 'hs-02', name: 'Wave BT Headset', price: 119.00, category: 'Headsets', emoji: '🎧', image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=300&fit=crop' },
  { id: 'mn-01', name: 'Vision 27" 1440p 165Hz', price: 329.99, category: 'Monitors', emoji: '🖥️', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop' },
  { id: 'mn-02', name: 'UltraSharp 32" 4K IPS', price: 599.00, category: 'Monitors', emoji: '🖥️', image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=400&h=300&fit=crop' },
  { id: 'st-01', name: 'NVMe SSD 1TB Gen4', price: 99.99, category: 'Storage', emoji: '💾', image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400&h=300&fit=crop' },
  { id: 'st-02', name: 'Portable SSD 2TB USB-C', price: 179.00, category: 'Storage', emoji: '💾', image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400&h=300&fit=crop' },
  { id: 'ac-01', name: 'USB-C Hub 8-in-1', price: 69.00, category: 'Accessories', emoji: '🔌', image: 'https://images.unsplash.com/photo-1587825147138-346c006f4b19?w=400&h=300&fit=crop' },
  { id: 'ac-02', name: 'Aluminum Laptop Stand', price: 39.00, category: 'Accessories', emoji: '🔌', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop' }
];

const productGrid = document.getElementById('productGrid');
const filters = document.getElementById('filters');
const cartPanel = document.getElementById('cartPanel');
const openCartBtn = document.getElementById('openCart');
const closeCartBtn = document.getElementById('closeCart');
const cartCount = document.getElementById('cartCount');
const cartItemsEl = document.getElementById('cartItems');
const cartItemsCountEl = document.getElementById('cartItemsCount');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const checkoutBtn = document.getElementById('checkoutBtn');

const footerFilterLinks = document.querySelectorAll('[data-filter-link]');
const categoryCards = document.querySelectorAll('.category');

const newsletterBtn = document.getElementById('subscribeBtn');
const newsletterMsg = document.getElementById('subscribeMsg');

let activeFilter = 'All';
let cartItems = [];

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

function renderProducts() {
  const filtered = activeFilter === 'All' ? products : products.filter(p => p.category === activeFilter);
  productGrid.innerHTML = '';
  filtered.forEach(product => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="img">
        <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';">
        <div class="fallback" style="display:none">${product.emoji}</div>
      </div>
      <div class="body">
        <div style="display:grid; gap:6px">
          <strong>${product.name}</strong>
          <div class="price"><span>${product.category}</span><strong>${formatPrice(product.price)}</strong></div>
        </div>
        <button class="btn btn-primary add" data-id="${product.id}">Add to Cart</button>
      </div>
    `;
    productGrid.appendChild(card);
  });
}

function setActiveFilter(value) {
  activeFilter = value;
  document.querySelectorAll('.chip').forEach(chip => {
    chip.classList.toggle('active', chip.getAttribute('data-filter') === value);
    if (value === 'All' && chip.getAttribute('data-filter') === 'All') chip.classList.add('active');
  });
  renderProducts();
}

function syncCart() {
  cartCount.textContent = cartItems.reduce((n, item) => n + item.quantity, 0);
  cartItemsCountEl.textContent = cartCount.textContent;
  const subtotal = cartItems.reduce((s, item) => s + item.price * item.quantity, 0);
  cartSubtotalEl.textContent = formatPrice(subtotal);

  cartItemsEl.innerHTML = '';
  cartItems.forEach(item => {
    const row = document.createElement('div');
    row.className = 'cart-row';
    row.innerHTML = `
      <div class="cart-thumb">
        <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';">
        <div class="fallback" style="display:none">${item.emoji}</div>
      </div>
      <div class="cart-meta">
        <strong>${item.name}</strong>
        <small style="color: var(--muted)">${item.category} • ${formatPrice(item.price)} × ${item.quantity}</small>
      </div>
      <div class="cart-actions">
        <div><button data-step="-1" data-id="${item.id}" class="btn btn-outline" aria-label="Decrease quantity">-</button> <button data-step="1" data-id="${item.id}" class="btn btn-outline" aria-label="Increase quantity">+</button></div>
        <button class="remove" data-remove="${item.id}">Remove</button>
      </div>
    `;
    cartItemsEl.appendChild(row);
  });
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  const existing = cartItems.find(i => i.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cartItems.push({ ...product, quantity: 1 });
  }
  syncCart();
}

function changeQuantity(productId, step) {
  const item = cartItems.find(i => i.id === productId);
  if (!item) return;
  item.quantity = Math.max(1, item.quantity + step);
  syncCart();
}

function removeFromCart(productId) {
  cartItems = cartItems.filter(i => i.id !== productId);
  syncCart();
}

function openCart() { cartPanel.classList.add('open'); }
function closeCart() { cartPanel.classList.remove('open'); }

// Event bindings

document.addEventListener('click', (e) => {
  const addBtn = e.target.closest('.add');
  if (addBtn) {
    addToCart(addBtn.getAttribute('data-id'));
    openCart();
  }

  const chip = e.target.closest('.chip');
  if (chip) setActiveFilter(chip.getAttribute('data-filter'));

  const removeBtn = e.target.closest('[data-remove]');
  if (removeBtn) removeFromCart(removeBtn.getAttribute('data-remove'));

  const qtyBtn = e.target.closest('button[data-step]');
  if (qtyBtn) changeQuantity(qtyBtn.getAttribute('data-id'), Number(qtyBtn.getAttribute('data-step')));

  const filterLink = e.target.closest('[data-filter-link]');
  if (filterLink) {
    setActiveFilter(filterLink.getAttribute('data-filter-link'));
  }
});

openCartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);

checkoutBtn.addEventListener('click', () => {
  if (cartItems.length === 0) { alert('Your cart is empty.'); return; }
  alert('Checkout successful (demo). Thank you for shopping at TechGear!');
  cartItems = [];
  syncCart();
  closeCart();
});

newsletterBtn.addEventListener('click', () => {
  newsletterMsg.textContent = 'Thanks for subscribing! (demo)';
  newsletterMsg.style.color = 'var(--ok)';
  setTimeout(() => newsletterMsg.textContent = '', 3000);
});

categoryCards.forEach(card => {
  card.addEventListener('click', () => {
    setActiveFilter(card.getAttribute('data-filter'));
    document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
  });
});

// Init
renderProducts();


