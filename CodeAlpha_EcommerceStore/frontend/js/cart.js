(() => {
  'use strict';

  const { $, formatCurrency } = window.Utils;
  const api = window.ShopNovaAPI;
  const store = window.ShopStore;
  const currency = 'USD';

  let cartItems = [];

  function init() {
    bindEvents();
    loadCart();
  }

  function bindEvents() {
    document.addEventListener('click', handleActions);
    $('#clear-cart')?.addEventListener('click', clearCart);
    window.addEventListener('storage', loadCart);
  }

  async function loadCart() {
    if (api?.getAuthToken()) {
      try {
        const data = await api.getCart();
        const apiItems = (data?.items || []).filter(item => item.product);
        if (apiItems.length) {
          cartItems = apiItems.map(item => ({
            id: item.product?._id || item.product,
            product: store?.normalizeProduct(item.product) || item.product,
            quantity: Number(item.quantity || 1),
            price: Number(item.price || item.product?.price || 0),
            subtotal: Number(item.subtotal || item.product?.price * item.quantity || 0),
          }));
          render();
          return;
        }
      } catch (error) {
        console.warn('Using local cart:', error.message);
      }
    }

    cartItems = store?.getCartEntries() || [];
    render();
  }

  async function handleActions(e) {
    const actionBtn = e.target.closest('[data-action]');
    if (!actionBtn) return;

    const id = Number(actionBtn.dataset.id);
    const item = cartItems.find(entry => Number(entry.product?.id ?? entry.product?._id) === id);
    if (!item) return;

    try {
      switch (actionBtn.dataset.action) {
        case 'increase':
          await updateQuantity(id, (item.quantity || 1) + 1);
          break;
        case 'decrease':
          await updateQuantity(id, Math.max((item.quantity || 1) - 1, 1));
          break;
        case 'remove':
          await removeItem(id);
          break;
        case 'save-later': {
          const product = item.product;
          if (product) store?.addToWishlist(product);
          await removeItem(id);
          if (window.Toast) {
            window.Toast.show({ title: 'Saved for later', message: product?.name || 'Item moved to wishlist.', type: 'info' });
          }
          break;
        }
      }
    } catch (error) {
      if (window.Toast) {
        window.Toast.show({ title: 'Cart update failed', message: error.message, type: 'danger' });
      }
    }
  }

  async function updateQuantity(productId, quantity) {
    if (api?.getAuthToken()) {
      try {
        await api.updateCartItem(productId, quantity);
      } catch (error) {
        console.warn('Local cart quantity update:', error.message);
      }
    }
    store?.updateCartQuantity(productId, quantity);
    await loadCart();
  }

  async function removeItem(productId) {
    if (api?.getAuthToken()) {
      try {
        await api.removeCartItem(productId);
      } catch (error) {
        console.warn('Local cart remove:', error.message);
      }
    }
    store?.removeFromCart(productId);
    await loadCart();
  }

  async function clearCart() {
    if (api?.getAuthToken()) {
      try {
        await api.clearCart();
      } catch (error) {
        console.warn('Local cart clear:', error.message);
      }
    }
    store?.clearCart();
    cartItems = [];
    render();
  }

  function renderEmptyState(message) {
    const container = $('#cart-items');
    const summarySubtotal = $('#summary-subtotal');
    const summaryDelivery = $('#summary-delivery');
    const summaryTax = $('#summary-tax');
    const summaryTotal = $('#summary-total');
    const emptyState = $('#cart-empty');
    const actions = $('#cart-actions');
    const clearBtn = $('#clear-cart');
    const itemCount = $('#summary-count');

    if (!container) return;

    container.innerHTML = `
      <div class="empty-state empty-state--card">
        <div class="empty-state__icon">🛒</div>
        <h3>${message}</h3>
        <p>Add a few premium essentials from the homepage to see them here.</p>
        <a class="btn btn-primary" href="../index.html#products-section">Browse Products</a>
      </div>`;
    emptyState?.classList.remove('hidden');
    actions?.classList.add('hidden');
    clearBtn?.classList.add('hidden');
    if (itemCount) itemCount.textContent = '0 items';
    if (summarySubtotal) summarySubtotal.textContent = formatCurrency(0, currency);
    if (summaryDelivery) summaryDelivery.textContent = formatCurrency(0, currency);
    if (summaryTax) summaryTax.textContent = formatCurrency(0, currency);
    if (summaryTotal) summaryTotal.textContent = formatCurrency(0, currency);
    store?.syncBadge();
  }

  function renderMedia(product) {
    const slug = product.imageSlug || 'headphones';
    if (product.image && (product.image.startsWith('assets') || product.image.startsWith('http') || product.image.startsWith('/'))) {
      return `<img class="cart-item__media cart-item__media-img" src="${product.image}" alt="${product.name || ''}" loading="lazy" />`;
    }
    return `<div class="cart-item__media product-card__image--${slug}"></div>`;
  }

  function render() {
    const container = $('#cart-items');
    const summarySubtotal = $('#summary-subtotal');
    const summaryDelivery = $('#summary-delivery');
    const summaryTax = $('#summary-tax');
    const summaryTotal = $('#summary-total');
    const emptyState = $('#cart-empty');
    const actions = $('#cart-actions');
    const clearBtn = $('#clear-cart');
    const itemCount = $('#summary-count');

    if (!container) return;

    if (!cartItems.length) {
      renderEmptyState('Your cart feels light');
      return;
    }

    emptyState?.classList.add('hidden');
    actions?.classList.remove('hidden');
    clearBtn?.classList.remove('hidden');

    const entries = cartItems.map(entry => {
      const product = entry.product;
      if (!product) return '';
      const lineTotal = Number(entry.subtotal || product.price * entry.quantity || 0);
      const discount = product.oldPrice > product.price
        ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
        : 0;
      const productId = product.id || product._id;

      return `
        <article class="cart-item reveal">
          ${renderMedia(product)}
          <div class="cart-item__body">
            <div class="cart-item__header">
              <div>
                <h3>${product.name || product.title || 'Premium Product'}</h3>
                <p>${product.category || 'Premium'} • ${product.brand || 'ShopNova'}</p>
              </div>
              <button class="text-link" type="button" data-action="remove" data-id="${productId}">Remove</button>
            </div>
            <div class="cart-item__details">
              <div class="cart-item__price">
                <strong>${formatCurrency(product.price || 0, currency)}</strong>
                ${product.oldPrice > product.price ? `<span>${formatCurrency(product.oldPrice, currency)}</span>` : ''}
                ${discount ? `<span class="pill pill--danger">-${discount}%</span>` : ''}
              </div>
              <div class="cart-item__controls">
                <div class="quantity-selector">
                  <button type="button" data-action="decrease" data-id="${productId}">−</button>
                  <span>${entry.quantity}</span>
                  <button type="button" data-action="increase" data-id="${productId}">+</button>
                </div>
                <button class="text-link" type="button" data-action="save-later" data-id="${productId}">Save for later</button>
              </div>
            </div>
            <div class="cart-item__footer">
              <span class="pill ${Number(product.stock || 0) > 0 ? 'pill--success' : 'pill--danger'}">${Number(product.stock || 0) > 0 ? 'In Stock' : 'Out of Stock'}</span>
              <span class="cart-item__line-total">${formatCurrency(lineTotal, currency)}</span>
            </div>
          </div>
        </article>`;
    }).join('');

    container.innerHTML = entries;
    if (itemCount) {
      itemCount.textContent = `${cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0)} items`;
    }

    const subtotal = cartItems.reduce((sum, entry) => sum + Number(entry.subtotal || entry.product?.price * entry.quantity || 0), 0);
    const delivery = subtotal > 0 ? (subtotal > 200 ? 0 : 12) : 0;
    const tax = subtotal * 0.08;
    const total = subtotal + delivery + tax;

    if (summarySubtotal) summarySubtotal.textContent = formatCurrency(subtotal, currency);
    if (summaryDelivery) summaryDelivery.textContent = formatCurrency(delivery, currency);
    if (summaryTax) summaryTax.textContent = formatCurrency(tax, currency);
    if (summaryTotal) summaryTotal.textContent = formatCurrency(total, currency);
    store?.syncBadge();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
