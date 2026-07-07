(() => {
  'use strict';

  const storage = window.Utils?.storage || {
    get(key, fallback = null) {
      try {
        const value = localStorage.getItem(key);
        return value !== null ? JSON.parse(value) : fallback;
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch {
        return false;
      }
    },
    remove(key) {
      localStorage.removeItem(key);
    },
  };

  const API_BASE_URL = (window.ShopNovaConfig?.apiBaseUrl || 'http://localhost:5000/api/v1').replace(/\/$/, '');

  function buildQuery(params = {}) {
    const entries = Object.entries(params).filter(([, value]) => value !== undefined && value !== null && value !== '');
    if (!entries.length) return '';
    return `?${new URLSearchParams(entries).toString()}`;
  }

  function getAuthState() {
    return storage.get('shopnova-auth', null);
  }

  function getAuthToken() {
    return getAuthState()?.token || null;
  }

  function setAuth(user, token) {
    storage.set('shopnova-auth', { user, token });
    if (user) {
      storage.set('shopnova-current-user', user);
    }
  }

  function clearAuth() {
    storage.remove('shopnova-auth');
    storage.remove('shopnova-current-user');
  }

  function syncLocalCart(cart) {
    const normalized = (cart?.items || []).map(item => ({
      id: item.product?._id || item.product || item.id,
      quantity: item.quantity || 1,
    }));
    storage.set('shopnova-cart', normalized);
    return normalized;
  }

  function syncLocalWishlist(wishlist) {
    const normalized = (wishlist?.products || []).map(product => (typeof product === 'string' ? product : product?._id || product?.id));
    storage.set('shopnova-wishlist', normalized.filter(Boolean));
    return normalized.filter(Boolean);
  }

  async function request(path, options = {}) {
    const url = `${API_BASE_URL}${path}`;
    const headers = new Headers(options.headers || {});
    const token = getAuthToken();

    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }

    if (!(options.body instanceof FormData) && options.body !== undefined && options.body !== null) {
      headers.set('Content-Type', 'application/json');
    }

    const config = {
      credentials: 'include',
      ...options,
      headers,
    };

    if (config.body && !(config.body instanceof FormData) && typeof config.body !== 'string') {
      config.body = JSON.stringify(config.body);
    }

    const response = await fetch(url, config);
    let payload = null;

    try {
      payload = await response.json();
    } catch {
      payload = null;
    }

    if (!response.ok) {
      const error = new Error(payload?.message || 'Request failed');
      error.status = response.status;
      error.payload = payload;
      throw error;
    }

    if (response.status === 204) {
      return {};
    }

    return payload?.data ?? payload;
  }

  async function login(credentials) {
    const data = await request('/auth/login', { method: 'POST', body: credentials });
    setAuth(data.user, data.token);
    return data;
  }

  async function register(payload) {
    const data = await request('/auth/register', { method: 'POST', body: payload });
    setAuth(data.user, data.token);
    return data;
  }

  async function logout() {
    try {
      await request('/auth/logout', { method: 'POST' });
    } finally {
      clearAuth();
    }
  }

  async function getMe() {
    const data = await request('/auth/me');
    return data?.user || data;
  }

  async function updateProfile(payload) {
    const data = await request('/auth/profile', { method: 'PUT', body: payload });
    const user = data?.user || data;
    if (user) {
      setAuth(user, getAuthToken());
    }
    return user;
  }

  async function getProducts(params = {}) {
    const data = await request(`/products${buildQuery(params)}`);
    return data?.products ? data : { products: data || [] };
  }

  async function getCategories() {
    const data = await request('/categories');
    return data?.categories || data || [];
  }

  async function getCart() {
    const data = await request('/cart');
    const cart = data?.cart || data;
    syncLocalCart(cart);
    return cart;
  }

  async function addToCart(productId, quantity = 1) {
    const data = await request('/cart/add', { method: 'POST', body: { productId, quantity } });
    const cart = data?.cart || data;
    syncLocalCart(cart);
    return cart;
  }

  async function updateCartItem(productId, quantity) {
    const data = await request(`/cart/update/${productId}`, { method: 'PUT', body: { quantity } });
    const cart = data?.cart || data;
    syncLocalCart(cart);
    return cart;
  }

  async function removeCartItem(productId) {
    const data = await request(`/cart/remove/${productId}`, { method: 'DELETE' });
    const cart = data?.cart || data;
    syncLocalCart(cart);
    return cart;
  }

  async function clearCart() {
    const data = await request('/cart/clear', { method: 'DELETE' });
    const cart = data?.cart || data;
    syncLocalCart(cart);
    return cart;
  }

  async function getWishlist() {
    const data = await request('/wishlist');
    const wishlist = data?.wishlist || data;
    syncLocalWishlist(wishlist);
    return wishlist;
  }

  async function addToWishlist(productId) {
    const data = await request('/wishlist/add', { method: 'POST', body: { productId } });
    const wishlist = data?.wishlist || data;
    syncLocalWishlist(wishlist);
    return wishlist;
  }

  async function removeFromWishlist(productId) {
    const data = await request(`/wishlist/remove/${productId}`, { method: 'DELETE' });
    const wishlist = data?.wishlist || data;
    syncLocalWishlist(wishlist);
    return wishlist;
  }

  async function moveWishlistItemToCart(productId) {
    const data = await request(`/wishlist/move-to-cart/${productId}`, { method: 'POST' });
    const wishlist = data?.wishlist || data;
    const cart = data?.cart || data;
    syncLocalWishlist(wishlist);
    syncLocalCart(cart);
    return { cart, wishlist };
  }

  async function getOrders() {
    const data = await request('/orders');
    return data?.orders || data || [];
  }

  async function placeOrder(payload) {
    const data = await request('/orders/place', { method: 'POST', body: payload });
    return data?.order || data;
  }

  async function applyCoupon(code, subtotal) {
    const data = await request('/coupons/apply', { method: 'POST', body: { code, subtotal } });
    return data;
  }

  function getCartCount() {
    const cart = storage.get('shopnova-cart', []);
    return cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  }

  window.ShopNovaAPI = {
    request,
    getAuthState,
    getAuthToken,
    setAuth,
    clearAuth,
    getCartCount,
    login,
    register,
    logout,
    getMe,
    updateProfile,
    getProducts,
    getCategories,
    getCart,
    addToCart,
    updateCartItem,
    removeCartItem,
    clearCart,
    getWishlist,
    addToWishlist,
    removeFromWishlist,
    moveWishlistItemToCart,
    getOrders,
    placeOrder,
    applyCoupon,
  };
})();
