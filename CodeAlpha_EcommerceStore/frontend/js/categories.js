(() => {
  'use strict';

  const { $, $$, formatCurrency, storage, debounce } = window.Utils;
  const categoriesData = [
    { name: 'Electronics', slug: 'electronics', icon: '📱', image: 'electronics', description: 'Premium devices, audio, and smart essentials.', productCount: 0 },
    { name: 'Fashion', slug: 'fashion', icon: '👟', image: 'fashion', description: 'Modern staples, accessories, and elevated everyday style.', productCount: 0 },
    { name: 'Beauty', slug: 'beauty', icon: '💄', image: 'beauty', description: 'Glow-boosting skincare, fragrance, and self-care favorites.', productCount: 0 },
    { name: 'Home & Kitchen', slug: 'home-kitchen', icon: '🪴', image: 'home', description: 'Build a calm, curated home with statement pieces.', productCount: 0 },
    { name: 'Sports', slug: 'sports', icon: '🏋️', image: 'sports', description: 'Performance-driven gear for training and recovery.', productCount: 0 },
    { name: 'Books', slug: 'books', icon: '📚', image: 'books', description: 'Inspiration, design, and thought-provoking reads.', productCount: 0 },
    { name: 'Gaming', slug: 'gaming', icon: '🎮', image: 'gaming', description: 'Immersive setups and gear for every play style.', productCount: 0 },
    { name: 'Furniture', slug: 'furniture', icon: '🪑', image: 'furniture', description: 'Refined comfort for your workspace and living space.', productCount: 0 },
    { name: 'Accessories', slug: 'accessories', icon: '👜', image: 'accessories', description: 'Polished finishing touches that elevate every look.', productCount: 0 },
    { name: 'Groceries', slug: 'groceries', icon: '🧺', image: 'groceries', description: 'Fresh picks and pantry staples for daily living.', productCount: 0 },
    { name: 'Health', slug: 'health', icon: '🧘', image: 'health', description: 'Wellness essentials that support a balanced routine.', productCount: 0 },
    { name: 'Kids', slug: 'kids', icon: '🧸', image: 'kids', description: 'Playful, durable picks for curious young minds.', productCount: 0 },
  ];

  const collections = [
    { title: 'Season Sale', subtitle: 'Save up to 40% on essentials', accent: 'Limited-time offers' },
    { title: 'Summer Collection', subtitle: 'Lightweight favorites for sunny days', accent: 'Fresh arrivals' },
    { title: 'Office Essentials', subtitle: 'Styled tools for elevated focus', accent: 'Desk-ready picks' },
    { title: 'Gaming Setup', subtitle: 'Immersive gear and premium accessories', accent: 'Next-level play' },
    { title: 'Travel Collection', subtitle: 'Ready-to-go gear for every journey', accent: 'Smart packing' },
  ];

  const brands = ['Apple', 'Samsung', 'Sony', 'Nike', 'Adidas', 'HP', 'Dell', 'Boat', 'Logitech'];
  const state = { products: [], view: 'grid', search: '', sort: 'alpha' };

  function init() {
    bindEvents();
    loadProducts();
    animateCounters();
    updateCartBadge();
  }

  function bindEvents() {
    const searchInput = $('#category-search');
    searchInput?.addEventListener('input', debounce(() => {
      state.search = searchInput.value.trim().toLowerCase();
      renderCategoryCards();
    }, 180));

    $('#sort-categories')?.addEventListener('change', (event) => {
      state.sort = event.target.value;
      renderCategoryCards();
    });

    $('#product-view-grid')?.addEventListener('click', () => {
      state.view = 'grid';
      updateProductView();
    });

    $('#product-view-list')?.addEventListener('click', () => {
      state.view = 'list';
      updateProductView();
    });

    document.addEventListener('click', handleActions);
    $('#quick-view-overlay')?.addEventListener('click', (event) => {
      if (event.target === event.currentTarget) hideQuickView();
    });
    $('#quick-view-close')?.addEventListener('click', hideQuickView);
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') hideQuickView();
    });

    $('#scroll-to-featured')?.addEventListener('click', () => {
      document.getElementById('featured-products')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  async function loadProducts() {
    try {
      const response = await fetch('../data/products.json');
      if (!response.ok) throw new Error('Failed to load product catalog');
      state.products = await response.json();
      syncCategoryCounts();
      renderCategoryCards();
      renderCollections();
      renderBrands();
      renderFeaturedProducts();
    } catch (error) {
      console.error(error);
      $('#category-grid').innerHTML = '<div class="empty-state"><div class="empty-state__icon">⚠️</div><h3>Unable to load categories.</h3><p>Please refresh and try again.</p></div>';
    }
  }

  function syncCategoryCounts() {
    const counts = state.products.reduce((acc, product) => {
      const category = product.category || 'General';
      acc[category] = (acc[category] || 0) + 1;
      return acc;
    }, {});

    categoriesData.forEach((category) => {
      category.productCount = counts[category.name] || 0;
    });
  }

  function renderCategoryCards() {
    const grid = $('#category-grid');
    if (!grid) return;

    const filtered = categoriesData.filter((category) => {
      const haystack = `${category.name} ${category.description}`.toLowerCase();
      return !state.search || haystack.includes(state.search);
    });

    const sorted = [...filtered].sort((a, b) => state.sort === 'alpha' ? a.name.localeCompare(b.name) : b.productCount - a.productCount);
    $('#category-count').textContent = `${sorted.length} categories`;

    grid.innerHTML = sorted.map((category) => `
      <article class="category-card reveal">
        <div class="category-card__visual ${category.image}">
          <div class="category-card__icon">${category.icon}</div>
        </div>
        <div class="category-card__body">
          <div class="category-card__top">
            <div>
              <h3>${category.name}</h3>
              <p>${category.description}</p>
            </div>
            <span class="pill">${category.productCount} items</span>
          </div>
          <div class="category-card__actions">
            <a class="btn btn-outline btn-sm" href="products.html#${category.slug}">Browse</a>
            <a class="btn btn-primary btn-sm" href="products.html">Shop Now</a>
          </div>
        </div>
      </article>
    `).join('');
  }

  function renderCollections() {
    const container = $('#collection-list');
    if (!container) return;
    container.innerHTML = collections.map((collection) => `
      <article class="collection-card reveal">
        <div class="collection-card__copy">
          <span class="collection-card__eyebrow">${collection.accent}</span>
          <h3>${collection.title}</h3>
          <p>${collection.subtitle}</p>
          <a class="btn btn-outline btn-sm" href="products.html">Shop Collection</a>
        </div>
      </article>
    `).join('');
  }

  function renderBrands() {
    const container = $('#brand-list');
    if (!container) return;
    container.innerHTML = brands.map((brand) => `
      <article class="brand-card reveal">
        <div class="brand-card__logo">${brand.slice(0, 2).toUpperCase()}</div>
        <h3>${brand}</h3>
        <p>Trusted premium picks</p>
      </article>
    `).join('');
  }

  function renderFeaturedProducts() {
    const container = $('#featured-products-grid');
    if (!container) return;

    const sections = categoriesData.slice(0, 6).map((category) => {
      const products = state.products.filter((product) => product.category === category.name).slice(0, 4);
      if (!products.length) return '';
      return `
        <section class="category-showcase reveal" id="${category.slug}">
          <div class="category-showcase__header">
            <div>
              <div class="section-tag">${category.icon} ${category.name}</div>
              <h3>${category.name} Essentials</h3>
            </div>
            <a href="products.html" class="text-link">See all</a>
          </div>
          <div class="featured-products__grid ${state.view === 'list' ? 'featured-products__grid--list' : ''}">
            ${products.map((product) => renderProductCard(product)).join('')}
          </div>
        </section>
      `;
    }).filter(Boolean).join('');

    container.innerHTML = sections;
  }

  function renderProductCard(product) {
    const discount = product.oldPrice && product.oldPrice > product.price ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;
    const stars = '★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating));

    return `
      <article class="product-card product-card--compact reveal">
        <div class="product-card__image-wrapper">
          <div class="product-card__image product-card__image--${product.image}"></div>
          ${discount ? `<span class="product-card__discount">-${discount}%</span>` : ''}
        </div>
        <div class="product-card__body">
          <div class="product-card__meta">
            <span class="product-card__category">${product.category}</span>
            <span class="product-card__stock">${product.stock > 0 ? 'In Stock' : 'Sold Out'}</span>
          </div>
          <h4>${product.name}</h4>
          <div class="product-card__rating">
            <span>${stars}</span>
            <span>(${product.reviews})</span>
          </div>
          <div class="product-card__footer">
            <div>
              <strong>${formatCurrency(product.price)}</strong>
              ${product.oldPrice > product.price ? `<span class="product-card__price-old">${formatCurrency(product.oldPrice)}</span>` : ''}
            </div>
            <div class="product-card__actions-inline">
              <button class="btn-icon btn-icon--small" type="button" data-action="wishlist" data-id="${product.id}" title="Wishlist">♡</button>
              <button class="btn-icon btn-icon--small" type="button" data-action="quick-view" data-id="${product.id}" title="Quick View">👁</button>
            </div>
          </div>
          <button class="btn btn-primary btn-full" type="button" data-action="add-cart" data-id="${product.id}">Add to Cart</button>
        </div>
      </article>
    `;
  }

  function updateProductView() {
    const cards = $$('.featured-products__grid');
    cards.forEach((grid) => {
      grid.classList.toggle('featured-products__grid--list', state.view === 'list');
    });
    $('#product-view-grid')?.classList.toggle('active', state.view === 'grid');
    $('#product-view-list')?.classList.toggle('active', state.view === 'list');
  }

  function handleActions(event) {
    const button = event.target.closest('[data-action]');
    if (!button) return;

    const productId = Number(button.dataset.id);
    const product = state.products.find((item) => item.id === productId);
    if (!product) return;

    if (button.dataset.action === 'add-cart') {
      addToCart(product);
    } else if (button.dataset.action === 'wishlist') {
      toggleWishlist(product);
    } else if (button.dataset.action === 'quick-view') {
      showQuickView(product);
    }
  }

  function addToCart(product) {
    const existing = storage.get('shopnova-cart', []);
    const existingItem = existing.find((item) => item.id === product.id);
    if (existingItem) {
      existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
      existing.push({ id: product.id, quantity: 1 });
    }
    storage.set('shopnova-cart', existing);
    updateCartBadge();
    if (window.Toast) {
      window.Toast.show({ title: 'Added to cart', message: `${product.name} is ready for checkout.`, type: 'success' });
    }
  }

  function toggleWishlist(product) {
    const existing = storage.get('shopnova-wishlist', []);
    const next = existing.includes(product.id) ? existing.filter((id) => id !== product.id) : [...existing, product.id];
    storage.set('shopnova-wishlist', next);
    updateCartBadge();
    if (window.Toast) {
      window.Toast.show({ title: existing.includes(product.id) ? 'Removed from wishlist' : 'Saved to wishlist', message: `${product.name} was updated.`, type: 'success' });
    }
  }

  function updateCartBadge() {
    const badge = $('#cart-badge');
    if (!badge) return;
    const cart = storage.get('shopnova-cart', []);
    const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    badge.textContent = count;
  }

  function showQuickView(product) {
    const overlay = $('#quick-view-overlay');
    const content = $('#quick-view-content');
    if (!overlay || !content) return;
    content.innerHTML = `
      <div class="quick-view-card">
        <div class="product-card__image product-card__image--${product.image}"></div>
        <div class="quick-view-card__body">
          <div class="section-tag">${product.category}</div>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="product-card__rating">
            <span>${'★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating))}</span>
            <span>(${product.reviews} reviews)</span>
          </div>
          <div class="product-card__footer">
            <strong>${formatCurrency(product.price)}</strong>
            ${product.oldPrice > product.price ? `<span class="product-card__price-old">${formatCurrency(product.oldPrice)}</span>` : ''}
          </div>
          <div class="category-card__actions">
            <button class="btn btn-primary" type="button" data-action="add-cart" data-id="${product.id}">Add to Cart</button>
            <button class="btn btn-outline" type="button" data-action="wishlist" data-id="${product.id}">Wishlist</button>
          </div>
        </div>
      </div>
    `;
    overlay.classList.remove('hidden');
    document.body.classList.add('no-scroll');
  }

  function hideQuickView() {
    $('#quick-view-overlay')?.classList.add('hidden');
    document.body.classList.remove('no-scroll');
  }

  function animateCounters() {
    const counters = $$('.counter-value');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count || 0);
        const duration = 1200;
        const start = performance.now();
        const step = (now) => {
          const progress = Math.min(1, (now - start) / duration);
          const current = Math.round(target * progress);
          el.textContent = `${current}${el.dataset.suffix || ''}`;
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        observer.unobserve(el);
      });
    }, { threshold: 0.6 });

    counters.forEach((counter) => observer.observe(counter));
  }

  document.addEventListener('DOMContentLoaded', init);
})();
