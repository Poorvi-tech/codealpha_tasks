(() => {
  'use strict';

  const { $, formatCurrency } = window.Utils;
  const api = window.ShopNovaAPI;
  const store = window.ShopStore;
  const currency = 'USD';

  let products = [];

  function assetUrl(path) {
    if (!path) return '';
    if (/^(https?:|\/|data:|\.{2}\/)/.test(path)) return path;
    return `../${path.replace(/^\//, '')}`;
  }

  function init() {
    bindEvents();
    loadWishlist();
  }

  function bindEvents() {
    document.addEventListener('click', handleActions);
    window.addEventListener('storage', loadWishlist);
  }

  async function loadWishlist() {
    if (api?.getAuthToken()) {
      try {
        const data = await api.getWishlist();
        const apiProducts = (data?.products || []).filter(Boolean);
        if (apiProducts.length) {
          products = apiProducts.map(product => store?.normalizeProduct(product) || product);
          render();
          return;
        }
      } catch (error) {
        console.warn('Using local wishlist:', error.message);
      }
    }

    products = store?.getWishlist() || [];
    render();
  }

  async function handleActions(e) {
    const actionBtn = e.target.closest('[data-action]');
    if (!actionBtn) return;

    const id = Number(actionBtn.dataset.id);
    const product = products.find(item => Number(item.id) === id);
    if (!product && actionBtn.dataset.action !== 'share') return;

    try {
      switch (actionBtn.dataset.action) {
        case 'move-to-cart':
          if (api?.getAuthToken()) {
            try { await api.moveWishlistItemToCart(id); } catch (error) { console.warn(error.message); }
          }
          store?.moveWishlistToCart(id);
          if (window.Toast) {
            window.Toast.show({ title: 'Moved to cart', message: product.name, type: 'success' });
          }
          break;
        case 'remove':
          if (api?.getAuthToken()) {
            try { await api.removeFromWishlist(id); } catch (error) { console.warn(error.message); }
          }
          store?.removeFromWishlist(id);
          if (window.Toast) {
            window.Toast.show({ title: 'Removed', message: 'Item removed from wishlist.', type: 'warning' });
          }
          break;
        case 'share':
          if (product) {
            await navigator.clipboard.writeText(`Check out ${product.name} at ShopNova — ${formatCurrency(product.price, currency)}`);
            if (window.Toast) {
              window.Toast.show({ title: 'Shared', message: 'Product details copied to clipboard.', type: 'success' });
            }
          }
          return;
      }

      await loadWishlist();
    } catch (error) {
      if (window.Toast) {
        window.Toast.show({ title: 'Wishlist update failed', message: error.message, type: 'danger' });
      }
    }
  }

  function renderEmptyState(message) {
    const container = $('#wishlist-grid');
    const count = $('#wishlist-count');
    if (!container) return;
    if (count) count.textContent = '0 saved';
    container.innerHTML = `
      <div class="empty-state empty-state--card">
        <div class="empty-state__icon">♡</div>
        <h3>${message}</h3>
        <p>Save products you love from the homepage and return here whenever you are ready.</p>
        <a class="btn btn-primary" href="../index.html#products-section">Browse Products</a>
      </div>`;
    store?.syncBadge();
  }

  function renderMedia(product) {
    const slug = product.imageSlug || 'headphones';
    if (product.image && (product.image.startsWith('assets') || product.image.startsWith('http') || product.image.startsWith('/') || product.image.startsWith('../'))) {
      return `<img class="wishlist-card__media wishlist-card__media-img" src="${assetUrl(product.image)}" alt="${product.name || ''}" loading="lazy" />`;
    }
    return `<div class="wishlist-card__media product-card__image--${slug}"></div>`;
  }

  function render() {
    const container = $('#wishlist-grid');
    const count = $('#wishlist-count');
    if (!container) return;

    if (count) count.textContent = `${products.length} saved`;

    if (!products.length) {
      renderEmptyState('No saved favorites yet');
      return;
    }

    container.innerHTML = products.map(product => {
      const discount = product.oldPrice > product.price
        ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
        : 0;

      return `
        <article class="wishlist-card reveal visible">
          ${renderMedia(product)}
          <div class="wishlist-card__body">
            <div class="wishlist-card__top">
              <h3>${product.name}</h3>
              <button class="text-link" type="button" data-action="remove" data-id="${product.id}">Remove</button>
            </div>
            <p>${product.category}</p>
            <div class="wishlist-card__price">
              <strong>${formatCurrency(product.price, currency)}</strong>
              ${product.oldPrice > product.price ? `<span>${formatCurrency(product.oldPrice, currency)}</span>` : ''}
              ${discount ? `<span class="pill pill--danger">-${discount}%</span>` : ''}
            </div>
            <div class="wishlist-card__actions">
              <button class="btn btn-primary btn-sm" type="button" data-action="move-to-cart" data-id="${product.id}">Move to Cart</button>
              <button class="btn btn-outline btn-sm" type="button" data-action="share" data-id="${product.id}">Share</button>
            </div>
          </div>
        </article>`;
    }).join('');

    store?.syncBadge();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
