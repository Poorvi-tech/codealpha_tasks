(() => {
  'use strict';

  const { $, $$, formatCurrency, storage, debounce } = window.Utils;
  const api = window.ShopNovaAPI;

  const state = {
    products: [],
    filtered: [],
    currentPage: 1,
    perPage: 12,
    view: 'grid',
    sort: 'featured',
    filters: {
      search: '',
      category: [],
      brand: [],
      rating: null,
      inStockOnly: false,
      discountOnly: false,
      color: [],
      size: [],
      maxPrice: 400
    },
    wishlist: new Set(storage.get('shopnova-wishlist', [])),
    compare: new Set(storage.get('shopnova-compare', [])),
    cart: new Set(storage.get('shopnova-cart', []))
  };

  let productData = [];

  function init() {
    bindEvents();
    loadProducts();
    initScrollReveal();
    initNavbar();
    syncCartBadge();
  }

  function bindEvents() {
    $('#live-search')?.addEventListener('input', debounce(handleSearchInput, 180));
    $('#search-trigger')?.addEventListener('click', () => applyFilters());
    $('#sort-select')?.addEventListener('change', e => {
      state.sort = e.target.value;
      applyFilters();
    });
    $('#per-page-select')?.addEventListener('change', e => {
      state.perPage = Number(e.target.value);
      state.currentPage = 1;
      render();
    });
    $('#grid-view')?.addEventListener('click', () => {
      state.view = 'grid';
      updateViewToggle();
      render();
    });
    $('#list-view')?.addEventListener('click', () => {
      state.view = 'list';
      updateViewToggle();
      render();
    });
    $('#reset-filters')?.addEventListener('click', resetFilters);
    $('#empty-reset')?.addEventListener('click', resetFilters);
    $('#quick-view-close')?.addEventListener('click', closeQuickView);
    $('#quick-view-overlay')?.addEventListener('click', e => {
      if (e.target === e.currentTarget) closeQuickView();
    });
    $('#price-range')?.addEventListener('input', e => {
      state.filters.maxPrice = Number(e.target.value);
      $('#price-range-value').textContent = state.filters.maxPrice;
      applyFilters();
    });
    $('#sidebar-search')?.addEventListener('input', e => {
      state.filters.search = e.target.value.trim().toLowerCase();
      applyFilters();
    });
    $('#in-stock-only')?.addEventListener('change', e => {
      state.filters.inStockOnly = e.target.checked;
      applyFilters();
    });
    $('#discount-only')?.addEventListener('change', e => {
      state.filters.discountOnly = e.target.checked;
      applyFilters();
    });

    document.addEventListener('click', e => {
      const btn = e.target.closest('[data-product-id]');
      if (!btn) return;
      const id = btn.dataset.productId;
      const product = productData.find(item => item.id === id);
      if (!product) return;

      if (e.target.closest('.product-card__wishlist')) {
        toggleWishlist(product.id);
      } else if (e.target.closest('.product-card__compare')) {
        toggleCompare(product.id);
      } else if (e.target.closest('.product-card__quick-view')) {
        openQuickView(product);
      } else if (e.target.closest('.product-card__add-btn')) {
        addToCart(product.id);
      }
    });

    $$('[data-filter-toggle]').forEach(toggle => {
      toggle.addEventListener('click', () => {
        const body = toggle.parentElement.querySelector('.filter-group__body');
        if (body) {
          body.classList.toggle('open');
          toggle.querySelector('span').textContent = body.classList.contains('open') ? '▾' : '▸';
        }
      });
    });

    window.addEventListener('scroll', () => {
      $('#scroll-top-btn')?.classList.toggle('visible', window.scrollY > 400);
    });
    $('#scroll-top-btn')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  async function loadProducts() {
    $('#products-grid').innerHTML = renderSkeletons(8);
    try {
      const payload = await api.getProducts({ limit: 100, sort: 'newest' });
      productData = (payload.products || []).map(normalizeProduct);
      state.products = productData;
      state.filtered = productData;
      await syncSessionState();
      populateFilterLists();
      applyFilters();
    } catch (error) {
      $('#products-grid').innerHTML = '<div class="empty-state"><div class="empty-state__icon">⚠️</div><h3>Unable to load products.</h3><p>Please refresh the page.</p></div>';
      console.error(error);
    }
  }

  async function syncSessionState() {
    try {
      const [cart, wishlist] = await Promise.all([api.getCart().catch(() => null), api.getWishlist().catch(() => null)]);
      if (cart?.items) {
        state.cart = new Set((cart.items || []).map(item => item.product?._id || item.product || item.id));
      }
      if (wishlist?.products) {
        state.wishlist = new Set((wishlist.products || []).map(product => product?._id || product || product?.id));
      }
      storage.set('shopnova-cart', [...state.cart]);
      storage.set('shopnova-wishlist', [...state.wishlist]);
      syncCartBadge();
    } catch {
      // Ignore unauthenticated or failed syncs.
    }
  }

  function handleSearchInput() {
    state.filters.search = $('#live-search').value.trim().toLowerCase();
    applyFilters();
  }

  function normalizeProduct(product) {
    const id = product._id || product.id;
    const categoryName = typeof product.category === 'string' ? product.category : product.category?.name || 'General';
    const title = product.title || product.name || 'Premium Product';
    const description = product.shortDescription || product.description || 'Premium product from ShopNova.';
    const price = Number(product.price || 0);
    const oldPrice = Number(product.oldPrice || price || 0);
    return {
      id,
      name: title,
      brand: product.brand || 'ShopNova',
      category: categoryName,
      description,
      price,
      oldPrice,
      rating: Number(product.rating || 0),
      reviews: Number(product.reviewsCount || product.reviews || 0),
      stock: Number(product.stock || 0),
      tags: Array.isArray(product.tags) ? product.tags : [],
      colors: Array.isArray(product.colors) ? product.colors : [],
      sizes: Array.isArray(product.sizes) ? product.sizes : [],
      badge: product.featured ? 'Featured' : product.trending ? 'New' : 'Best Seller',
      image: deriveImageName(title, categoryName),
      sortOrder: Number(product.createdAt ? Date.parse(product.createdAt) : 0),
      _raw: product,
    };
  }

  function deriveImageName(title, category) {
    const text = `${title} ${category}`.toLowerCase();
    if (/watch|smart|audio|headphone|speaker/.test(text)) return 'headphones';
    if (/shoe|sneaker|boot|trainer|sport/.test(text)) return 'sneakers';
    if (/bag|tote|purse|wallet/.test(text)) return 'tote';
    if (/lamp|chair|decor|home/.test(text)) return 'lamp';
    if (/coffee|kitchen|cook/.test(text)) return 'coffee';
    if (/camera|photo|lens/.test(text)) return 'camera';
    if (/candle|beauty|serum/.test(text)) return 'candle';
    if (/jacket|shirt|dress|fashion|wear/.test(text)) return 'jacket';
    return 'headphones';
  }

  function populateFilterLists() {
    const categorySet = [...new Set(productData.map(item => item.category))].sort();
    const brandSet = [...new Set(productData.map(item => item.brand))].sort();
    const colorSet = [...new Set(productData.flatMap(item => item.colors || []))].sort();
    const sizeSet = [...new Set(productData.flatMap(item => item.sizes || []))].sort();

    $('#category-filter-list').innerHTML = categorySet.map(renderCheckbox('category')).join('');
    $('#brand-filter-list').innerHTML = brandSet.map(renderCheckbox('brand')).join('');
    $('#color-filter-list').innerHTML = colorSet.map(renderCheckbox('color')).join('');
    $('#size-filter-list').innerHTML = sizeSet.map(renderCheckbox('size')).join('');

    bindFilterCheckboxes();
  }

  function renderCheckbox(field) {
    return value => `
      <label class="filter-chip">
        <input type="checkbox" value="${value}" data-filter-field="${field}" /> ${value}
      </label>`;
  }

  function bindFilterCheckboxes() {
    $$('input[data-filter-field]').forEach(input => {
      input.addEventListener('change', () => {
        const field = input.dataset.filterField;
        const value = input.value;
        if (input.checked) {
          if (!state.filters[field].includes(value)) state.filters[field].push(value);
        } else {
          state.filters[field] = state.filters[field].filter(item => item !== value);
        }
        applyFilters();
      });
    });
  }

  function applyFilters() {
    const searchTerm = state.filters.search;
    const visible = productData.filter(product => {
      const haystack = [product.name, product.brand, product.description, product.category, ...product.tags].join(' ').toLowerCase();
      const matchesSearch = !searchTerm || haystack.includes(searchTerm);
      const matchesCategory = state.filters.category.length === 0 || state.filters.category.includes(product.category);
      const matchesBrand = state.filters.brand.length === 0 || state.filters.brand.includes(product.brand);
      const matchesRating = state.filters.rating === null || product.rating >= state.filters.rating;
      const matchesPrice = product.price <= state.filters.maxPrice;
      const matchesStock = !state.filters.inStockOnly || product.stock > 0;
      const matchesDiscount = !state.filters.discountOnly || product.oldPrice > product.price;
      const matchesColor = state.filters.color.length === 0 || state.filters.color.some(color => product.colors.includes(color));
      const matchesSize = state.filters.size.length === 0 || state.filters.size.some(size => product.sizes.includes(size));
      return matchesSearch && matchesCategory && matchesBrand && matchesRating && matchesPrice && matchesStock && matchesDiscount && matchesColor && matchesSize;
    });

    state.filtered = visible;
    state.currentPage = 1;
    sortProducts();
    render();
  }

  function sortProducts() {
    const sorted = [...state.filtered];
    switch (state.sort) {
      case 'newest':
        sorted.sort((a, b) => b.sortOrder - a.sortOrder);
        break;
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case 'sales':
        sorted.sort((a, b) => b.reviews - a.reviews);
        break;
      case 'discount':
        sorted.sort((a, b) => (b.oldPrice - b.price) - (a.oldPrice - a.price));
        break;
      default:
        sorted.sort((a, b) => a.sortOrder - b.sortOrder);
    }
    state.filtered = sorted;
  }

  function render() {
    const grid = $('#products-grid');
    const empty = $('#empty-state');
    const count = $('#product-counter');
    const resultCount = $('#result-count');
    const pagination = $('#pagination');

    if (!grid) return;

    const totalItems = state.filtered.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / state.perPage));
    const start = (state.currentPage - 1) * state.perPage;
    const end = start + state.perPage;
    const pageItems = state.filtered.slice(start, end);

    count.textContent = `${totalItems} items`;
    resultCount.textContent = `${totalItems} products`;

    if (!pageItems.length) {
      grid.innerHTML = '';
      empty.classList.remove('hidden');
      pagination.innerHTML = '';
      return;
    }

    empty.classList.add('hidden');
    grid.className = `products-grid ${state.view === 'list' ? 'products-grid--list' : ''}`;
    grid.innerHTML = pageItems.map(product => renderProductCard(product)).join('');
    renderPagination(totalPages);
    attachCardInteractions();
    animateCards();
  }

  function renderProductCard(product) {
    const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
    const stars = '★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating));
    const inWishlist = state.wishlist.has(product.id);
    const inCompare = state.compare.has(product.id);
    const stockStatus = product.stock <= 5 ? 'Low Stock' : 'In Stock';
    const badgeClass = product.badge === 'Featured' ? 'badge-best' : product.badge === 'New' ? 'badge-new' : 'badge-best';

    return `
      <article class="product-card reveal" data-product-id="${product.id}">
        <div class="product-card__image-wrapper">
          <div class="product-card__image product-card__image--${product.image}"></div>
          <div class="product-card__badge"><span class="badge ${badgeClass}">${product.badge}</span></div>
          ${discount > 0 ? `<div class="product-card__discount">-${discount}%</div>` : ''}
          <div class="product-card__actions">
            <button class="product-card-action-btn product-card__wishlist ${inWishlist ? 'wishlist-active' : ''}" type="button" aria-label="Wishlist">${inWishlist ? '♥' : '♡'}</button>
            <button class="product-card-action-btn product-card__compare ${inCompare ? 'wishlist-active' : ''}" type="button" aria-label="Compare">⇄</button>
            <button class="product-card-action-btn product-card__quick-view" type="button" aria-label="Quick View">👁</button>
          </div>
        </div>
        <div class="product-card__body">
          <div class="product-card__meta">
            <span class="product-card__category">${product.category}</span>
            <span class="product-card__stock">${stockStatus}</span>
          </div>
          <h3 class="product-card__name">${product.name}</h3>
          <p class="product-card__description">${product.description}</p>
          <div class="product-card__rating">
            <span class="product-card__stars">${stars}</span>
            <span class="product-card__rating-count">(${product.reviews})</span>
          </div>
          <div class="product-card__footer">
            <div class="product-card__price-wrap">
              <span class="product-card__price-current">${formatCurrency(product.price)}</span>
              ${product.oldPrice > product.price ? `<span class="product-card__price-old">${formatCurrency(product.oldPrice)}</span>` : ''}
            </div>
            <button class="product-card__add-btn" type="button">+ Add</button>
          </div>
          <div class="product-card__tags">
            ${product.tags.slice(0, 3).map(tag => `<span class="product-card__tag">${tag}</span>`).join('')}
          </div>
        </div>
      </article>
    `;
  }

  function attachCardInteractions() {
    const cards = $$('.product-card');
    cards.forEach(card => {
      card.addEventListener('mouseenter', () => card.classList.add('hovered'));
      card.addEventListener('mouseleave', () => card.classList.remove('hovered'));
    });
  }

  function renderPagination(totalPages) {
    const pagination = $('#pagination');
    if (!pagination) return;
    if (totalPages <= 1) {
      pagination.innerHTML = '';
      return;
    }

    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(`<button class="page-btn ${i === state.currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`);
    }
    pagination.innerHTML = `
      <button class="page-btn" data-page="${Math.max(1, state.currentPage - 1)}">←</button>
      ${pages.join('')}
      <button class="page-btn" data-page="${Math.min(totalPages, state.currentPage + 1)}">→</button>`;

    pagination.querySelectorAll('[data-page]').forEach(button => {
      button.addEventListener('click', () => {
        state.currentPage = Number(button.dataset.page);
        render();
        window.scrollTo({ top: 320, behavior: 'smooth' });
      });
    });
  }

  function renderSkeletons(count) {
    return Array.from({ length: count }, () => `
      <div class="skeleton-product-card reveal">
        <div class="skeleton skeleton-image"></div>
        <div class="skeleton-body">
          <div class="skeleton skeleton-title"></div>
          <div class="skeleton skeleton-text"></div>
          <div class="skeleton skeleton-text" style="width:70%"></div>
        </div>
      </div>
    `).join('');
  }

  function updateViewToggle() {
    $('#grid-view')?.classList.toggle('active', state.view === 'grid');
    $('#list-view')?.classList.toggle('active', state.view === 'list');
  }

  function resetFilters() {
    state.filters = {
      search: '',
      category: [],
      brand: [],
      rating: null,
      inStockOnly: false,
      discountOnly: false,
      color: [],
      size: [],
      maxPrice: 400
    };
    state.sort = 'featured';
    state.currentPage = 1;
    $('#live-search').value = '';
    $('#sidebar-search').value = '';
    $('#price-range').value = 400;
    $('#price-range-value').textContent = '400';
    $('#in-stock-only').checked = false;
    $('#discount-only').checked = false;
    $('#sort-select').value = 'featured';
    $$('input[data-filter-field]').forEach(input => input.checked = false);
    applyFilters();
  }

  function openQuickView(product) {
    const overlay = $('#quick-view-overlay');
    const content = $('#quick-view-content');
    if (!overlay || !content) return;
    content.innerHTML = `
      <div class="quick-view__panel">
        <div class="quick-view__image product-card__image--${product.image}"></div>
        <div class="quick-view__body">
          <div class="product-card__meta">
            <span class="product-card__category">${product.category}</span>
            <span class="badge badge-best">${product.badge}</span>
          </div>
          <h2 id="quick-view-title">${product.name}</h2>
          <p class="product-card__description">${product.description}</p>
          <div class="product-card__rating">
            <span class="product-card__stars">${'★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating))}</span>
            <span class="product-card__rating-count">(${product.reviews} reviews)</span>
          </div>
          <div class="product-card__price-wrap">
            <span class="product-card__price-current">${formatCurrency(product.price)}</span>
            ${product.oldPrice > product.price ? `<span class="product-card__price-old">${formatCurrency(product.oldPrice)}</span>` : ''}
          </div>
          <div class="quick-view__actions">
            <div class="quantity-selector">
              <button type="button">−</button>
              <span>1</span>
              <button type="button">+</button>
            </div>
            <button class="btn btn-primary" type="button">Add to Cart</button>
            <button class="btn btn-outline" type="button">Wishlist</button>
          </div>
          <div class="product-card__tags">
            ${product.tags.map(tag => `<span class="product-card__tag">${tag}</span>`).join('')}
          </div>
        </div>
      </div>`;
    overlay.classList.add('open');
    document.body.classList.add('no-scroll');
  }

  function closeQuickView() {
    $('#quick-view-overlay')?.classList.remove('open');
    document.body.classList.remove('no-scroll');
  }

  async function toggleWishlist(id) {
    if (!api.getAuthToken()) {
      window.location.href = 'login.html';
      return;
    }

    try {
      if (state.wishlist.has(id)) {
        await api.removeFromWishlist(id);
        state.wishlist.delete(id);
      } else {
        await api.addToWishlist(id);
        state.wishlist.add(id);
      }
      storage.set('shopnova-wishlist', [...state.wishlist]);
      render();
      syncCartBadge();
      if (window.Toast) {
        window.Toast.show({ title: state.wishlist.has(id) ? 'Saved to wishlist' : 'Removed from wishlist', message: 'Your saved items were updated.', type: 'success' });
      }
    } catch (error) {
      if (window.Toast) {
        window.Toast.show({ title: 'Wishlist update failed', message: error.message, type: 'danger' });
      }
    }
  }

  async function toggleCompare(id) {
    if (state.compare.has(id)) state.compare.delete(id); else state.compare.add(id);
    storage.set('shopnova-compare', [...state.compare]);
    render();
  }

  async function addToCart(id) {
    if (!api.getAuthToken()) {
      window.location.href = 'login.html';
      return;
    }

    try {
      const cart = await api.addToCart(id, 1);
      state.cart = new Set((cart.items || []).map(item => item.product?._id || item.product || item.id));
      storage.set('shopnova-cart', [...state.cart]);
      syncCartBadge();
      if (window.Toast) {
        window.Toast.show({ title: 'Added to cart', message: 'The product is ready for checkout.', type: 'success' });
      }
    } catch (error) {
      if (window.Toast) {
        window.Toast.show({ title: 'Cart update failed', message: error.message, type: 'danger' });
      }
    }
  }

  function syncCartBadge() {
    const badge = $('#cart-badge');
    if (badge) badge.textContent = state.cart.size;
  }

  function initScrollReveal() {
    const targets = $$('.reveal, .reveal-left, .reveal-right');
    if (!targets.length || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach(el => observer.observe(el));
  }

  function initNavbar() {
    const navbar = $('#main-navbar');
    const onScroll = () => navbar?.classList.toggle('scrolled', window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function animateCards() {
    $$('.product-card').forEach((card, index) => {
      card.animate([
        { opacity: 0, transform: 'translateY(18px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 260, delay: index * 30, fill: 'forwards' });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
