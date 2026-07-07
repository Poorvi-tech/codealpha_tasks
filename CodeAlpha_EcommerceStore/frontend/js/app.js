/**
 * app.js — ShopNova Application Initialiser
 *
 * Bootstraps all modules on DOMContentLoaded:
 *  - Page loader
 *  - Navbar scroll behaviour + mobile menu
 *  - Toast notification system
 *  - Modal manager
 *  - Scroll-reveal animations (IntersectionObserver)
 *  - Scroll-to-top button
 *  - Hero search bar
 *  - Promo banner dismiss
 *  - Demo product / category cards
 */

(() => {
  'use strict';

  /* ─── Alias shortcuts ─── */
  const { $, $$, debounce, throttle, storage, formatCurrency,
          discountPercent, renderStars, uid, scrollTo } = window.Utils;
  const api = window.ShopNovaAPI;

  /* ═══════════════════════════════════════
     1. PAGE LOADER
  ═══════════════════════════════════════ */
  function initLoader() {
    const loader = $('#page-loader');
    if (!loader) return;

    const hideLoader = () => {
      setTimeout(() => {
        loader.classList.add('hidden');
        // Trigger hero entrance animations once loaded
        $('#hero-section')?.classList.add('hero-loaded');
      }, 400);
    };

    // Check if window is already loaded
    if (document.readyState === 'complete') {
      hideLoader();
    } else {
      window.addEventListener('load', hideLoader);
    }
  }

  /* ═══════════════════════════════════════════
     2. NAVBAR
  ═══════════════════════════════════════════ */
  function initNavbar() {
    const navbar      = $('#main-navbar');
    const hamburger   = $('#hamburger-btn');
    const mobileMenu  = $('#mobile-menu');

    if (!navbar) return;

    /* Scroll behaviour — add .scrolled class */
    const onScroll = throttle(() => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
      $('#scroll-top-btn')?.classList.toggle('visible', window.scrollY > 400);
    }, 100);

    window.addEventListener('scroll', onScroll, { passive: true });

    /* Mobile hamburger toggle */
    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', () => {
        const isOpen = hamburger.classList.toggle('open');
        mobileMenu.classList.toggle('open', isOpen);
        hamburger.setAttribute('aria-expanded', String(isOpen));
        document.body.classList.toggle('no-scroll', isOpen);
      });

      /* Close mobile menu on link click */
      $$('.navbar__mobile-link', mobileMenu).forEach(link => {
        link.addEventListener('click', () => {
          hamburger.classList.remove('open');
          mobileMenu.classList.remove('open');
          document.body.classList.remove('no-scroll');
        });
      });
    }

    /* Highlight active nav link based on URL hash / path */
    function setActiveLink() {
      const current = location.hash || location.pathname;
      $$('.navbar__link, .navbar__mobile-link').forEach(link => {
        const href = link.getAttribute('href') || '';
        link.classList.toggle('active', href === current || href === location.pathname);
      });
    }
    setActiveLink();
    window.addEventListener('hashchange', setActiveLink);
  }

  /* ═══════════════════════════════════════════
     3. TOAST NOTIFICATION SYSTEM
  ═══════════════════════════════════════════ */
  const Toast = (() => {
    const ICONS = {
      success: '✅',
      warning: '⚠️',
      danger:  '❌',
      info:    'ℹ️'
    };

    function show({ title = '', message = '', type = 'info', duration = 3500 }) {
      const container = $('#toast-container');
      if (!container) return;

      const id   = uid('toast');
      const icon = ICONS[type] || ICONS.info;

      const toast = document.createElement('div');
      toast.id        = id;
      toast.className = `toast toast-${type} animate-fadeInRight`;
      toast.innerHTML = `
        <span class="toast-icon">${icon}</span>
        <div class="toast-content">
          ${title   ? `<div class="toast-title">${title}</div>`   : ''}
          ${message ? `<div class="toast-message">${message}</div>` : ''}
        </div>
        <button class="toast-close" aria-label="Dismiss">✕</button>
      `;

      /* Close button */
      toast.querySelector('.toast-close').addEventListener('click', () => dismiss(toast));
      container.appendChild(toast);

      /* Auto-dismiss */
      const timer = setTimeout(() => dismiss(toast), duration);
      toast._timer = timer;

      return toast;
    }

    function dismiss(toast) {
      if (!toast) return;
      clearTimeout(toast._timer);
      toast.classList.add('toast-exit');
      toast.addEventListener('animationend', () => toast.remove(), { once: true });
    }

    return { show, dismiss };
  })();

  window.Toast = Toast;

  /* ═══════════════════════════════════════════
     4. MODAL MANAGER
  ═══════════════════════════════════════════ */
  const ModalManager = (() => {
    let openModalId = null;

    function open(id) {
      const overlay = $(`#${id}-overlay`);
      if (!overlay) return;

      // Close any open modal first
      if (openModalId) close(openModalId);

      overlay.classList.add('open');
      document.body.classList.add('no-scroll');
      openModalId = id;
    }

    function close(id) {
      const overlay = $(`#${id}-overlay`);
      if (!overlay) return;
      overlay.classList.remove('open');
      document.body.classList.remove('no-scroll');
      if (openModalId === id) openModalId = null;
    }

    function closeAll() {
      $$('.modal-overlay.open').forEach(o => o.classList.remove('open'));
      document.body.classList.remove('no-scroll');
      openModalId = null;
    }

    function init() {
      /* Close on overlay backdrop click */
      $$('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', e => {
          if (e.target === overlay) closeAll();
        });
      });

      /* Close buttons inside modals */
      $$('.modal-close').forEach(btn => {
        btn.addEventListener('click', closeAll);
      });

      /* Open triggers (data-modal-target="id") */
      $$('[data-modal-target]').forEach(trigger => {
        trigger.addEventListener('click', () => open(trigger.dataset.modalTarget));
      });

      /* ESC key */
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && openModalId) closeAll();
      });
    }

    return { open, close, closeAll, init };
  })();

  window.ModalManager = ModalManager;

  /* ═══════════════════════════════════════════
     5. SCROLL-REVEAL ANIMATIONS
  ═══════════════════════════════════════════ */
  let scrollRevealObserver = null;

  function initScrollReveal() {
    scrollRevealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          scrollRevealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    observeRevealElements();
  }

  function revealGridCards(grid) {
    if (!grid) return;
    grid.querySelectorAll('.reveal, .reveal-scale').forEach((el, index) => {
      setTimeout(() => el.classList.add('visible'), index * 60);
    });
  }

  function observeRevealElements(root = document) {
    if (!scrollRevealObserver) return;
    const selector = '.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children';
    const targets = root === document
      ? $$(selector).filter(el => !el.classList.contains('visible'))
      : Array.from(root.querySelectorAll(selector)).filter(el => !el.classList.contains('visible'));

    targets.forEach(el => {
      scrollRevealObserver.observe(el);
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        el.classList.add('visible');
        scrollRevealObserver.unobserve(el);
      }
    });
  }

  /* ═══════════════════════════════════════════
     6. SCROLL-TO-TOP BUTTON
  ═══════════════════════════════════════════ */
  function initScrollTop() {
    const btn = $('#scroll-top-btn');
    if (!btn) return;
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ═══════════════════════════════════════════
     7. HERO SEARCH BAR
  ═══════════════════════════════════════════ */
  function initHeroSearch() {
    const form   = $('#hero-search-form');
    const input  = $('#hero-search-input');
    if (!form || !input) return;

    form.addEventListener('submit', e => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) { input.focus(); return; }
      Toast.show({ title: '🔍 Searching…', message: `Results for "${q}" coming soon!`, type: 'info' });
    });

    // Keyboard shortcut: Ctrl+K / Cmd+K → focus hero search
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        input.focus();
        input.select();
      }
    });
  }

  /* ═══════════════════════════════════════════
     8. PROMO BANNER
  ═══════════════════════════════════════════ */
  function initPromoBanner() {
    const banner  = $('#promo-banner');
    const dismiss = $('#promo-dismiss');
    if (!banner || !dismiss) return;

    const dismissed = storage.get('promo-dismissed', false);
    if (dismissed) { banner.remove(); return; }

    dismiss.addEventListener('click', () => {
      banner.style.height = banner.offsetHeight + 'px';
      requestAnimationFrame(() => {
        banner.style.transition = 'height 0.3s ease, opacity 0.3s ease';
        banner.style.height  = '0';
        banner.style.opacity = '0';
        banner.style.overflow = 'hidden';
        setTimeout(() => banner.remove(), 350);
      });
      storage.set('promo-dismissed', true);
    });
  }

  /* ═══════════════════════════════════════════
     9. DEMO PRODUCT CARDS (Placeholder for Phase 2)
  ═══════════════════════════════════════════ */
  const IMG = {
    category: slug => `assets/images/categories/${slug}.jpg`,
    product: slug => `assets/images/products/${slug}.jpg`
  };

  let DEMO_PRODUCTS = [
    { id: 1, name: 'Wireless Pro Headphones', category: 'Electronics', price: 249.99, originalPrice: 349.99, rating: 4.8, reviews: 1240, badge: 'Best Seller', image: IMG.product('headphones'), description: 'Premium over-ear headphones with active noise cancellation, 40-hour battery life, and studio-quality sound for music lovers and commuters.', tags: ['Wireless', 'Noise Cancelling', 'Bluetooth 5.3'] },
    { id: 2, name: 'Minimal Leather Sneakers', category: 'Fashion', price: 129.99, originalPrice: 179.99, rating: 4.6, reviews: 892, badge: 'New', image: IMG.product('sneakers'), description: 'Handcrafted leather sneakers with a clean minimalist design. Cushioned insole and durable rubber outsole for all-day comfort.', tags: ['Leather', 'Unisex', 'Casual'] },
    { id: 3, name: 'Smart Watch Series X', category: 'Electronics', price: 399.99, originalPrice: 499.99, rating: 4.9, reviews: 3421, badge: 'Hot', image: IMG.product('watch'), description: 'Advanced fitness tracking, heart-rate monitoring, GPS, and seamless smartphone notifications in a sleek aluminium case.', tags: ['Fitness', 'GPS', 'Water Resistant'] },
    { id: 4, name: 'Designer Tote Bag', category: 'Fashion', price: 89.99, originalPrice: 120.00, rating: 4.5, reviews: 543, badge: 'Sale', image: IMG.product('tote-bag'), description: 'Spacious vegan-leather tote with interior pockets and reinforced handles — perfect for work, travel, or weekend outings.', tags: ['Vegan Leather', 'Spacious', 'Everyday'] },
    { id: 5, name: 'Coffee Maker Pro', category: 'Kitchen', price: 159.99, originalPrice: 209.99, rating: 4.7, reviews: 678, badge: 'New', image: IMG.product('coffee-maker'), description: 'Programmable drip coffee maker with thermal carafe, brew-strength control, and auto shut-off for barista-quality mornings.', tags: ['Programmable', 'Thermal Carafe', '12-Cup'] },
    { id: 6, name: 'Yoga Mat Premium', category: 'Sports', price: 49.99, originalPrice: 69.99, rating: 4.4, reviews: 1102, badge: '', image: IMG.product('yoga-mat'), description: 'Extra-thick non-slip yoga mat with alignment lines. Eco-friendly TPE material that is lightweight and easy to clean.', tags: ['Non-Slip', 'Eco-Friendly', '6mm Thick'] },
    { id: 7, name: 'Polaroid Camera Kit', category: 'Electronics', price: 119.99, originalPrice: 149.99, rating: 4.6, reviews: 412, badge: 'Hot', image: IMG.product('camera'), description: 'Instant-print camera kit with built-in flash, selfie mirror, and a starter pack of colour film for capturing memories on the go.', tags: ['Instant Print', 'Portable', 'Film Included'] },
    { id: 8, name: 'Scented Candle Set', category: 'Home', price: 34.99, originalPrice: 44.99, rating: 4.8, reviews: 2890, badge: 'Best Seller', image: IMG.product('candle-set'), description: 'Set of three hand-poured soy candles in lavender, vanilla, and cedarwood scents. 45-hour burn time each with cotton wicks.', tags: ['Soy Wax', 'Gift Set', 'Long Lasting'] }
  ];

  let DEMO_CATEGORIES = [
    { name: 'Electronics', count: 248, slug: 'electronics' },
    { name: 'Fashion', count: 512, slug: 'fashion' },
    { name: 'Home', count: 189, slug: 'home' },
    { name: 'Sports', count: 301, slug: 'sports' },
    { name: 'Kitchen', count: 142, slug: 'kitchen' },
    { name: 'Beauty', count: 376, slug: 'beauty' },
    { name: 'Furniture', count: 164, slug: 'furniture' },
    { name: 'Gaming', count: 227, slug: 'gaming' },
    { name: 'Accessories', count: 318, slug: 'accessories' },
    { name: 'Books', count: 195, slug: 'books' }
  ];

  function getBadgeClass(badge) {
    if (badge === 'Sale') return 'sale';
    if (badge === 'Hot') return 'hot';
    if (badge === 'New') return 'new';
    return 'best';
  }

  /* ═══════════════════════════════════════════
     QUICK VIEW MODAL
  ═══════════════════════════════════════════ */
  const QuickView = (() => {
    let activeProduct = null;
    let quantity = 1;
    const store = () => window.ShopStore;

    function render(product) {
      const discount = discountPercent(product.originalPrice, product.price);
      const stars = '★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating));
      const inWishlist = store()?.isInWishlist(product.id);
      const tags = (product.tags || []).map(tag => `<span class="product-card__tag">${tag}</span>`).join('');

      return `
        <div class="quick-view__panel">
          <div class="quick-view__image">
            <img src="${product.image}" alt="${product.name}" width="460" height="460" />
            ${discount > 0 ? `<span class="product-card__discount" style="top:1rem;right:1rem">-${discount}%</span>` : ''}
          </div>
          <div class="quick-view__body">
            <div class="product-card__meta">
              <span class="product-card__category">${product.category}</span>
              ${product.badge ? `<span class="badge badge-${getBadgeClass(product.badge)}">${product.badge}</span>` : ''}
            </div>
            <h2 id="quick-view-title">${product.name}</h2>
            <p class="product-card__description">${product.description || ''}</p>
            <div class="product-card__rating">
              <span class="product-card__stars">${stars}</span>
              <span class="product-card__rating-count">(${product.reviews.toLocaleString()} reviews)</span>
            </div>
            <div class="product-card__price-wrap">
              <span class="product-card__price-current">${formatCurrency(product.price)}</span>
              ${product.originalPrice > product.price
                ? `<span class="product-card__price-old">${formatCurrency(product.originalPrice)}</span>`
                : ''}
            </div>
            <div class="quick-view__actions">
              <div class="quantity-selector" id="qv-quantity">
                <button type="button" data-qty="dec" aria-label="Decrease quantity">−</button>
                <span id="qv-qty-value">${quantity}</span>
                <button type="button" data-qty="inc" aria-label="Increase quantity">+</button>
              </div>
              <button class="btn btn-primary" type="button" id="qv-add-cart">Add to Cart</button>
              <button class="btn btn-outline" type="button" id="qv-wishlist">${inWishlist ? '♥ Wishlisted' : '♡ Wishlist'}</button>
            </div>
            ${tags ? `<div class="product-card__tags">${tags}</div>` : ''}
          </div>
        </div>
      `;
    }

    function bindEvents() {
      const content = $('#quick-view-content');
      if (!content || !activeProduct) return;

      content.querySelector('[data-qty="dec"]')?.addEventListener('click', () => {
        quantity = Math.max(1, quantity - 1);
        const el = $('#qv-qty-value');
        if (el) el.textContent = quantity;
      });

      content.querySelector('[data-qty="inc"]')?.addEventListener('click', () => {
        quantity = Math.min(10, quantity + 1);
        const el = $('#qv-qty-value');
        if (el) el.textContent = quantity;
      });

      $('#qv-add-cart')?.addEventListener('click', async () => {
        if (store()) await store().addToCartWithApi(activeProduct, quantity);
        Toast.show({
          title: 'Added to Cart!',
          message: `${quantity} × ${activeProduct.name}`,
          type: 'success'
        });
        close();
      });

      $('#qv-wishlist')?.addEventListener('click', async () => {
        const btn = $('#qv-wishlist');
        const result = store() ? await store().toggleWishlistWithApi(activeProduct) : { added: false };
        if (btn) btn.textContent = result.added ? '♥ Wishlisted' : '♡ Wishlist';

        const cardBtn = document.querySelector(`#product-${activeProduct.id} .wishlist-btn`);
        if (cardBtn) {
          cardBtn.classList.toggle('wishlist-active', result.added);
          cardBtn.innerHTML = result.added ? '♥' : '♡';
        }

        Toast.show({
          title: result.added ? 'Added to Wishlist' : 'Removed from Wishlist',
          message: activeProduct.name,
          type: result.added ? 'info' : 'warning'
        });
      });
    }

    function open(product) {
      const overlay = $('#quick-view-overlay');
      const content = $('#quick-view-content');
      if (!overlay || !content || !product) return;

      activeProduct = product;
      quantity = 1;
      content.innerHTML = render(product);
      bindEvents();
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
      $('#quick-view-close')?.focus();
    }

    function close() {
      const overlay = $('#quick-view-overlay');
      if (!overlay) return;
      overlay.classList.remove('open');
      overlay.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');
      activeProduct = null;
      quantity = 1;
    }

    function init() {
      $('#quick-view-close')?.addEventListener('click', close);
      $('#quick-view-overlay')?.addEventListener('click', e => {
        if (e.target.id === 'quick-view-overlay') close();
      });
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && $('#quick-view-overlay')?.classList.contains('open')) close();
      });
    }

    return { open, close, init };
  })();

  window.QuickView = QuickView;

  function mapApiProduct(product) {
    const id = product._id || product.id;
    const categoryName = typeof product.category === 'string' ? product.category : product.category?.name || 'General';
    const title = product.title || product.name || 'Premium Product';
    return {
      id,
      name: title,
      category: categoryName,
      price: Number(product.price || 0),
      originalPrice: Number(product.oldPrice || product.price || 0),
      rating: Number(product.rating || 4.5),
      reviews: Number(product.reviewsCount || product.reviews || 0),
      badge: product.featured ? 'Best Seller' : product.trending ? 'Hot' : 'New',
      image: product.thumbnail || product.image || IMG.product('headphones'),
      description: product.shortDescription || product.description || 'Premium product from ShopNova.',
      tags: Array.isArray(product.tags) ? product.tags : [],
      brand: product.brand || 'ShopNova',
      stock: Number(product.stock || 0),
    };
  }

  async function loadHomeData() {
  if (!api) return;
  try {
    const [categoriesResult, featuredResult, trendingResult] = await Promise.allSettled([
      api.getCategories(),
      api.getFeaturedProducts(8),
      api.getTrendingProducts(8),
    ]);

    if (categoriesResult.status === 'fulfilled' && Array.isArray(categoriesResult.value) && categoriesResult.value.length) {
      DEMO_CATEGORIES = categoriesResult.value.map((cat, index) => ({
        name: cat.name || 'Category',
        count: Number(cat.productCount || cat.count || 0),
        slug: cat.slug || (cat.name || `category-${index + 1}`).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        image: cat.image || '',
      }));
    }

    const featured = featuredResult.status === 'fulfilled' ? featuredResult.value : [];
    const trending = trendingResult.status === 'fulfilled' ? trendingResult.value : [];
    const merged = [...featured, ...trending];
    if (merged.length) {
      const unique = new Map();
      merged.forEach(item => {
        const mapped = mapApiProduct(item);
        if (mapped.id) unique.set(mapped.id, mapped);
      });
      DEMO_PRODUCTS = Array.from(unique.values());
    }
  } catch (error) {
    // Keep existing demo data when backend is unavailable.
    if (window.Toast && /Server is starting|timeout|network/i.test(error.message || '')) {
      window.Toast.show({ title: 'Server is starting', message: 'Server is starting, please wait...', type: 'warning' });
    }
  }
}
  function renderProductCard(product) {
    const discount = discountPercent(product.originalPrice, product.price);
    const stars    = '★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating));

    const badgeHtml = product.badge ? `
      <div class="product-card__badge">
        <span class="badge badge-${getBadgeClass(product.badge)}">${product.badge}</span>
      </div>` : '';

    const discountHtml = discount > 0
      ? `<div class="product-card__discount">-${discount}%</div>`
      : '';

    return `
      <article class="product-card reveal" data-product-id="${product.id}" data-category="${product.category}" id="product-${product.id}">
        <div class="product-card__image-wrapper">
          <img class="product-card__image" src="${product.image}" alt="${product.name}" loading="lazy" decoding="async" width="400" height="400" />
          ${badgeHtml}
          ${discountHtml}
          <div class="product-card__actions">
            <button class="product-card-action-btn wishlist-btn" title="Add to Wishlist" aria-label="Wishlist">♡</button>
            <button class="product-card-action-btn quick-view-btn" title="Quick View" aria-label="Quick View">👁</button>
          </div>
        </div>
        <div class="product-card__body">
          <p class="product-card__category">${product.category}</p>
          <h3 class="product-card__name">${product.name}</h3>
          <div class="product-card__rating">
            <span class="product-card__stars">${stars}</span>
            <span class="product-card__rating-count">(${product.reviews.toLocaleString()})</span>
          </div>
          <div class="product-card__footer">
            <div class="product-card__price">
              <span class="product-card__price-current">${formatCurrency(product.price)}</span>
              ${product.originalPrice > product.price
                ? `<span class="product-card__price-old">${formatCurrency(product.originalPrice)}</span>`
                : ''}
            </div>
            <button class="product-card__add-btn" aria-label="Add to cart">Add To Cart</button>
          </div>
        </div>
      </article>
    `;
  }

  /**
   * Render a single category card
   * @param {Object} cat
   * @returns {string} HTML
   */
  function renderCategoryCard(cat) {
    const slug = cat.slug || cat.name.toLowerCase().replace(/\s+/g, '-').replace(/&/g, '');
    const image = cat.image || IMG.category(slug);
    return `
      <div class="category-card reveal-scale" id="cat-${slug}" role="button" tabindex="0" aria-label="Browse ${cat.name}">
        <img class="category-card__image" src="${image}" alt="${cat.name}" loading="lazy" decoding="async" width="600" height="450" />
        <div class="category-card__overlay">
          <div class="category-card__content">
            <h3 class="category-card__title">${cat.name}</h3>
            <p class="category-card__count">${cat.count} products</p>
          </div>
        </div>
        <div class="category-card__arrow" aria-hidden="true">→</div>
      </div>
    `;
  }

  function renderProducts(filter = 'all') {
    const grid = $('#products-grid');
    if (!grid) return;

    const items = filter === 'all'
      ? DEMO_PRODUCTS
      : DEMO_PRODUCTS.filter(p => p.category.toLowerCase() === filter.toLowerCase());

    grid.innerHTML = items.map(renderProductCard).join('');
    attachProductEvents(grid);
    revealGridCards(grid);

    items.forEach(product => {
      const btn = grid.querySelector(`#product-${product.id} .wishlist-btn`);
      if (btn && window.ShopStore?.isInWishlist(product.id)) {
        btn.classList.add('wishlist-active');
        btn.innerHTML = '♥';
      }
    });
  }

  function initProducts() {
    renderProducts('all');
  }

  function initCategories() {
    const grid = $('#categories-grid');
    if (grid) {
      grid.innerHTML = DEMO_CATEGORIES.map(renderCategoryCard).join('');
      revealGridCards(grid);

      grid.querySelectorAll('.category-card').forEach(card => {
        const navigate = () => { window.location.href = 'pages/categories.html'; };
        card.addEventListener('click', navigate);
        card.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            navigate();
          }
        });
      });
    }
  }

  function initProductFilters() {
    const filters = {
      'filter-all': 'all',
      'filter-electronics': 'Electronics',
      'filter-fashion': 'Fashion',
      'filter-home': 'Home'
    };

    Object.entries(filters).forEach(([id, value]) => {
      const btn = $(`#${id}`);
      if (!btn) return;
      btn.addEventListener('click', () => {
        $$('#products-section .btn-ghost').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProducts(value);
      });
    });
  }

  function attachProductEvents(container) {
    /* Add to cart */
    container.querySelectorAll('.product-card__add-btn').forEach(btn => {
      btn.addEventListener('click', async e => {
        e.stopPropagation();
        const card = btn.closest('.product-card');
        const product = DEMO_PRODUCTS.find(p => p.id === Number(card?.dataset.productId));
        if (!product) return;

        if (window.ShopStore) await window.ShopStore.addToCartWithApi(product, 1);

        btn.innerHTML        = '✓';
        btn.style.background = 'var(--color-success)';
        setTimeout(() => {
          btn.innerHTML        = 'Add To Cart';
          btn.style.background = '';
        }, 1200);

        Toast.show({ title: 'Added to Cart!', message: product.name, type: 'success' });
      });
    });

    /* Wishlist toggle */
    container.querySelectorAll('.wishlist-btn').forEach(btn => {
      btn.addEventListener('click', async e => {
        e.stopPropagation();
        const card = btn.closest('.product-card');
        const product = DEMO_PRODUCTS.find(p => p.id === Number(card?.dataset.productId));
        if (!product) return;

        const result = window.ShopStore
          ? await window.ShopStore.toggleWishlistWithApi(product)
          : { added: btn.classList.toggle('wishlist-active') };

        btn.innerHTML = result.added ? '♥' : '♡';
        btn.classList.toggle('wishlist-active', result.added);
        Toast.show({
          title:   result.added ? '❤️ Added to Wishlist' : '💔 Removed from Wishlist',
          message: product.name,
          type:    result.added ? 'info' : 'warning'
        });
      });
    });

    /* Quick view modal */
    container.querySelectorAll('.quick-view-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const card = btn.closest('.product-card');
        const product = DEMO_PRODUCTS.find(p => p.id === Number(card?.dataset.productId));
        if (product) QuickView.open(product);
      });
    });
  }

  /* ═══════════════════════════════════════════
     10. NEWSLETTER FORM
  ═══════════════════════════════════════════ */
  function initNewsletter() {
    const form = $('#newsletter-form');
    const homeForm = $('#home-newsletter-form');
    const homeFeedback = $('#home-newsletter-feedback');

    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]').value.trim();
        if (!window.Utils.isValidEmail(email)) {
          Toast.show({ title: 'Invalid Email', message: 'Please enter a valid email.', type: 'danger' });
          return;
        }
        Toast.show({ title: '🎉 Subscribed!', message: `Welcome! We'll keep ${email} in the loop.`, type: 'success' });
        form.reset();
      });
    }

    if (homeForm && homeFeedback) {
      homeForm.addEventListener('submit', e => {
        e.preventDefault();
        const input = homeForm.querySelector('input[type="email"]');
        const email = input.value.trim();

        if (!window.Utils.isValidEmail(email)) {
          homeFeedback.textContent = 'Please enter a valid email address.';
          homeFeedback.className = 'newsletter-feedback error';
          input.focus();
          return;
        }

        homeFeedback.textContent = `Thanks, ${email} — you’re on the list!`;
        homeFeedback.className = 'newsletter-feedback success';
        homeForm.reset();
      });
    }
  }

  /* ═══════════════════════════════════════════
     11. COUNTDOWN TIMER
  ═══════════════════════════════════════════ */
  function initCountdown() {
    const hEl = $('#cd-hours');
    const mEl = $('#cd-minutes');
    const sEl = $('#cd-seconds');
    if (!hEl || !mEl || !sEl) return;

    const end = Date.now() + 24 * 60 * 60 * 1000;

    const pad = n => String(n).padStart(2, '0');
    const tick = () => {
      const diff = Math.max(0, end - Date.now());
      hEl.textContent = pad(Math.floor(diff / 3600000));
      mEl.textContent = pad(Math.floor((diff % 3600000) / 60000));
      sEl.textContent = pad(Math.floor((diff % 60000) / 1000));
    };

    tick();
    setInterval(tick, 1000);
  }

  /* ═══════════════════════════════════════════
     12. TESTIMONIAL SLIDER
  ═══════════════════════════════════════════ */
  function initTestimonials() {
    const track = $('#testimonial-track');
    const prevBtn = $('#testimonial-prev');
    const nextBtn = $('#testimonial-next');
    const dotsWrap = $('#testimonial-dots');
    if (!track || !prevBtn || !nextBtn || !dotsWrap) return;

    const cards = $$('#testimonial-track .testimonial-card');
    if (!cards.length) return;

    let current = 0;
    const renderDots = () => {
      dotsWrap.innerHTML = '';
      cards.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = `testimonial-dot${index === current ? ' active' : ''}`;
        dot.setAttribute('aria-label', `Show testimonial ${index + 1}`);
        dot.addEventListener('click', () => goTo(index));
        dotsWrap.appendChild(dot);
      });
    };

    const goTo = index => {
      current = (index + cards.length) % cards.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      renderDots();
    };

    prevBtn.addEventListener('click', () => goTo(current - 1));
    nextBtn.addEventListener('click', () => goTo(current + 1));

    setInterval(() => goTo(current + 1), 6000);
    goTo(0);
  }

  /* ═══════════════════════════════════════════
     13. FEATURES MARQUEE
  ═══════════════════════════════════════════ */
  function initMarquee() {
    const track = $('#marquee-track');
    if (!track) return;
    // Duplicate content for seamless loop
    track.innerHTML += track.innerHTML;
  }

  /* ═══════════════════════════════════════════
     12. DROPDOWN MENUS
  ═══════════════════════════════════════════ */
  function initDropdowns() {
    $$('.dropdown').forEach(dropdown => {
      const trigger = dropdown.querySelector('[data-dropdown-toggle]');
      if (!trigger) return;

      trigger.addEventListener('click', e => {
        e.stopPropagation();
        $$('.dropdown.open').forEach(d => { if (d !== dropdown) d.classList.remove('open'); });
        dropdown.classList.toggle('open');
      });
    });

    document.addEventListener('click', () => $$('.dropdown.open').forEach(d => d.classList.remove('open')));
  }

  /* ═══════════════════════════════════════════
     BOOTSTRAP
  ═══════════════════════════════════════════ */
  async function boot() {
    await loadHomeData();
    initLoader();
    initNavbar();
    ModalManager.init();
    initScrollTop();
    initHeroSearch();
    initPromoBanner();
    initProducts();
    initCategories();
    initProductFilters();
    QuickView.init();
    initScrollReveal();
    initNewsletter();
    initCountdown();
    initTestimonials();
    initMarquee();
    initDropdowns();
    window.ShopStore?.syncBadge();

    console.info('%c🛍 ShopNova initialised', 'color:#4F46E5;font-weight:bold;font-size:14px');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
