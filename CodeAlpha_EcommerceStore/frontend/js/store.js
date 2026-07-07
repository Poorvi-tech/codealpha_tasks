/**
 * store.js — Local cart & wishlist persistence (works offline / without API)
 */
(() => {
  'use strict';

  const { storage } = window.Utils;

  const CART_KEY = 'shopnova-local-cart';
  const WISHLIST_KEY = 'shopnova-local-wishlist';

  function normalizeProduct(product) {
    if (!product) return null;
    const id = product.id ?? product._id;
    const image = product.image || '';
    let imageSlug = product.imageSlug || 'headphones';
    if (typeof image === 'string' && image.includes('/')) {
      const match = image.match(/\/([^/]+)\.(jpg|jpeg|png|webp)$/i);
      if (match) imageSlug = match[1];
    } else if (typeof image === 'string' && !image.includes('/')) {
      imageSlug = image;
    }

    return {
      id,
      _id: id,
      name: product.name || product.title || 'Product',
      title: product.name || product.title || 'Product',
      category: product.category?.name || product.category || 'General',
      brand: product.brand || 'ShopNova',
      description: product.description || '',
      price: Number(product.price || 0),
      oldPrice: Number(product.originalPrice ?? product.oldPrice ?? product.price ?? 0),
      rating: Number(product.rating || 0),
      reviews: Number(product.reviews || 0),
      stock: Number(product.stock ?? 24),
      badge: product.badge || '',
      image,
      imageSlug,
      tags: product.tags || [],
    };
  }

  function getCart() {
    return storage.get(CART_KEY, []);
  }

  function saveCart(items) {
    storage.set(CART_KEY, items);
    syncLegacyCart(items);
    syncBadge();
    return items;
  }

  function syncLegacyCart(items) {
    storage.set('shopnova-cart', items.map(entry => ({
      id: entry.product?.id ?? entry.product?._id,
      quantity: entry.quantity || 1,
    })));
  }

  function getCartEntries() {
    return getCart().map(entry => ({
      id: entry.product?.id ?? entry.product?._id,
      product: entry.product,
      quantity: Number(entry.quantity || 1),
      price: Number(entry.product?.price || 0),
      subtotal: Number(entry.product?.price || 0) * Number(entry.quantity || 1),
    }));
  }

  function addToCart(product, quantity = 1) {
    const normalized = normalizeProduct(product);
    if (!normalized?.id) return getCart();

    const items = getCart();
    const existing = items.find(entry => (entry.product?.id ?? entry.product?._id) === normalized.id);

    if (existing) {
      existing.quantity = Math.min(99, Number(existing.quantity || 1) + quantity);
    } else {
      items.push({ product: normalized, quantity: Math.max(1, quantity) });
    }

    return saveCart(items);
  }

  function updateCartQuantity(productId, quantity) {
    const items = getCart();
    const entry = items.find(item => (item.product?.id ?? item.product?._id) === productId);
    if (!entry) return items;
    entry.quantity = Math.max(1, Math.min(99, quantity));
    return saveCart(items);
  }

  function removeFromCart(productId) {
    const items = getCart().filter(entry => (entry.product?.id ?? entry.product?._id) !== productId);
    return saveCart(items);
  }

  function clearCart() {
    return saveCart([]);
  }

  function getWishlist() {
    return storage.get(WISHLIST_KEY, []);
  }

  function saveWishlist(products) {
    const normalized = products.map(normalizeProduct).filter(Boolean);
    storage.set(WISHLIST_KEY, normalized);
    storage.set('shopnova-wishlist', normalized.map(p => p.id));
    syncBadge();
    return normalized;
  }

  function isInWishlist(productId) {
    return getWishlist().some(p => p.id === productId);
  }

  function addToWishlist(product) {
    const normalized = normalizeProduct(product);
    if (!normalized?.id) return getWishlist();

    const items = getWishlist();
    if (!items.some(p => p.id === normalized.id)) {
      items.push(normalized);
    }
    return saveWishlist(items);
  }

  function removeFromWishlist(productId) {
    return saveWishlist(getWishlist().filter(p => p.id !== productId));
  }

  function toggleWishlist(product) {
    const id = product?.id ?? product?._id;
    if (!id) return { added: false, items: getWishlist() };
    if (isInWishlist(id)) {
      return { added: false, items: removeFromWishlist(id) };
    }
    return { added: true, items: addToWishlist(product) };
  }

  function moveWishlistToCart(productId) {
    const product = getWishlist().find(p => p.id === productId);
    if (product) {
      addToCart(product, 1);
      removeFromWishlist(productId);
    }
    return getCart();
  }

  function getCartCount() {
    return getCart().reduce((sum, entry) => sum + Number(entry.quantity || 1), 0);
  }

  function syncBadge() {
    const badge = document.getElementById('cart-badge');
    if (badge) badge.textContent = getCartCount();
  }

  async function addToCartWithApi(product, quantity = 1) {
    const api = window.ShopNovaAPI;
    if (api?.getAuthToken()) {
      try {
        await api.addToCart(product.id, quantity);
      } catch (error) {
        console.warn('API cart sync failed, saved locally.', error);
      }
    }
    return addToCart(product, quantity);
  }

  async function toggleWishlistWithApi(product) {
    const api = window.ShopNovaAPI;
    const result = toggleWishlist(product);
    if (api?.getAuthToken()) {
      try {
        if (result.added) await api.addToWishlist(product.id);
        else await api.removeFromWishlist(product.id);
      } catch (error) {
        console.warn('API wishlist sync failed, saved locally.', error);
      }
    }
    return result;
  }

  window.ShopStore = {
    normalizeProduct,
    getCart,
    getCartEntries,
    addToCart,
    addToCartWithApi,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    getWishlist,
    isInWishlist,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    toggleWishlistWithApi,
    moveWishlistToCart,
    getCartCount,
    syncBadge,
  };
})();
