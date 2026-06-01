// ============================================
// LUXETILE — Home Page Logic
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  renderCategories();
  renderProducts(PRODUCTS);
  initFilters();
  initSearch();
  initScrollAnimations();
});

// ---- Navbar ----
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile toggle
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });
}

// ---- Render Categories ----
function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  if (!grid) return;

  grid.innerHTML = CATEGORIES.map(cat => `
    <div class="category-card reveal" onclick="filterByCategory('${cat.filter}')">
      <img src="${cat.image}" alt="${cat.name}" loading="lazy"
        onerror="this.style.display='none'; this.parentElement.style.background='linear-gradient(135deg, #E8D8C4, #C8A96E)'">
      <div class="card-overlay">
        <span class="card-label">${cat.name}</span>
        <span class="card-count">${cat.count}</span>
      </div>
      <div class="card-arrow">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
      </div>
    </div>
  `).join('');
}

// ---- Render Products ----
function renderProducts(products) {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  if (products.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          <line x1="8" y1="8" x2="14" y2="14"/><line x1="14" y1="8" x2="8" y2="14"/>
        </svg>
        <h3>No tiles found</h3>
        <p>Try adjusting your search or filter criteria</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = products.map((product, index) => `
    <div class="product-card reveal" style="transition-delay: ${index * 0.05}s" onclick="goToProduct(${product.id})">
      <div class="product-card-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy"
          onerror="this.style.display='none'; this.parentElement.style.background='linear-gradient(135deg, ${product.colors[0]}, ${product.colors[1] || product.colors[0]})'">
        ${product.badge ? `<span class="product-card-badge">${product.badge}</span>` : ''}
        <button class="product-card-wishlist" onclick="event.stopPropagation(); toggleWishlist(${product.id}, this)" aria-label="Add to wishlist">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
        </button>
      </div>
      <div class="product-card-info">
        <div class="product-card-category">${product.category} · ${product.material}</div>
        <h3 class="product-card-name">${product.name}</h3>
        <div class="product-card-specs">
          <span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
            ${product.size}
          </span>
          <span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
            ${product.finish}
          </span>
        </div>
        <div class="product-card-footer">
          <div class="product-card-price">
            <span class="currency">₹</span>
            <span class="amount">${product.price}</span>
            <span class="unit">/sq.ft</span>
          </div>
          <button class="product-card-cart" onclick="event.stopPropagation(); quickAddToCart(${product.id})" aria-label="Add to cart">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </button>
        </div>
      </div>
    </div>
  `).join('');

  // Re-trigger scroll animations for newly rendered cards
  initScrollAnimations();
}

// ---- Filter by Category ----
function filterByCategory(category) {
  // Scroll to products section
  const productsSection = document.getElementById('products');
  if (productsSection) {
    productsSection.scrollIntoView({ behavior: 'smooth' });
  }

  // Update active filter tab
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.filter === category);
  });

  // Filter and render
  const filtered = category === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === category);
  
  renderProducts(filtered);
}

// ---- Init Filters ----
function initFilters() {
  const tabs = document.getElementById('filterTabs');
  if (!tabs) return;

  tabs.addEventListener('click', (e) => {
    const tab = e.target.closest('.filter-tab');
    if (!tab) return;

    const filter = tab.dataset.filter;
    filterByCategory(filter);
  });
}

// ---- Search ----
function initSearch() {
  const searchInput = document.getElementById('searchInput');
  if (!searchInput) return;

  let debounceTimer;
  searchInput.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const query = searchInput.value.trim().toLowerCase();
      
      // Get currently active category
      const activeTab = document.querySelector('.filter-tab.active');
      const category = activeTab ? activeTab.dataset.filter : 'All';

      let filtered = category === 'All' 
        ? PRODUCTS 
        : PRODUCTS.filter(p => p.category === category);

      if (query) {
        filtered = filtered.filter(p => 
          p.name.toLowerCase().includes(query) ||
          p.material.toLowerCase().includes(query) ||
          p.finish.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
        );
      }

      renderProducts(filtered);
    }, 250);
  });
}

// ---- Navigation to Product ----
function goToProduct(id) {
  window.location.href = `product.html?id=${id}`;
}

// ---- Wishlist Toggle ----
function toggleWishlist(id, btn) {
  btn.classList.toggle('active');
  const svg = btn.querySelector('svg');
  if (btn.classList.contains('active')) {
    svg.setAttribute('fill', 'currentColor');
    btn.style.background = 'var(--color-accent)';
    btn.style.color = 'white';
  } else {
    svg.setAttribute('fill', 'none');
    btn.style.background = 'rgba(255,255,255,0.9)';
    btn.style.color = 'inherit';
  }
}

// ---- Quick Add to Cart ----
function quickAddToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  // Get cart from localStorage
  let cart = JSON.parse(localStorage.getItem('luxetile_cart') || '[]');
  const existing = cart.find(item => item.id === id);
  
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }

  localStorage.setItem('luxetile_cart', JSON.stringify(cart));
  updateCartCount();

  // Visual feedback
  const countEl = document.getElementById('cartCount');
  if (countEl) {
    countEl.style.transform = 'scale(1.4)';
    setTimeout(() => { countEl.style.transform = 'scale(1)'; }, 200);
  }
}

// ---- Update Cart Count ----
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('luxetile_cart') || '[]');
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const countEl = document.getElementById('cartCount');
  
  if (countEl) {
    if (totalItems > 0) {
      countEl.textContent = totalItems;
      countEl.style.display = 'flex';
    } else {
      countEl.style.display = 'none';
    }
  }
}

// ---- Scroll Animations (IntersectionObserver) ----
function initScrollAnimations() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach(el => {
    if (!el.classList.contains('visible')) {
      observer.observe(el);
    }
  });
}

// Init cart count on load
updateCartCount();
