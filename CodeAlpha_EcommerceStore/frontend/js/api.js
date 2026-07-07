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

  const API_CONFIG = window.ShopNovaConfig || {};
  const API_BASE_URL = (API_CONFIG.apiBaseUrl || 'http://localhost:5000/api/v1').replace(/\/$/, '');
  const REQUEST_TIMEOUT_MS = Number(API_CONFIG.requestTimeoutMs || 15000);
  const REQUEST_RETRY_COUNT = Number(API_CONFIG.requestRetryCount || 2);
  const REQUEST_RETRY_DELAY_MS = Number(API_CONFIG.requestRetryDelayMs || 1200);

  function buildQuery(params = {}) {
    const entries = Object.entries(params).filter(([, value]) => value !== undefined && value !== null && value !== '');
    if (!entries.length) return '';
    return `?${new URLSearchParams(entries).toString()}`;
  }

  function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  function isRecoverable(status) {
    return status === 0 || status === 408 || status === 425 || status === 429 || status >= 500;
  }

  function getAuthState() {
    return storage.get('shopnova-auth', null);
  }

  function getAuthToken() {
    return getAuthState()?.token || null;
  }

  function setAuth(user, token) {
    storage.set('shopnova-auth', { user, token });
    if (user) storage.set('shopnova-current-user', user);
  }

  function redirectToLogin() {
    const current = window.location.pathname || '';
    if (current.includes('login.html') || current.includes('register.html')) return;
    window.location.href = current.includes('/pages/') ? 'login.html' : 'pages/login.html';
  }

  function clearAuth({ redirect = false } = {}) {
    storage.remove('shopnova-auth');
    storage.remove('shopnova-current-user');
    if (redirect) redirectToLogin();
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
    const maxRetries = options.retryCount ?? REQUEST_RETRY_COUNT;
    const timeoutMs = options.timeoutMs ?? REQUEST_TIMEOUT_MS;
    const retryDelayMs = options.retryDelayMs ?? REQUEST_RETRY_DELAY_MS;
    const suppressUnauthorizedRedirect = Boolean(options.suppressUnauthorizedRedirect);

    const cleanedOptions = { ...options };
    delete cleanedOptions.retryCount;
    delete cleanedOptions.timeoutMs;
    delete cleanedOptions.retryDelayMs;
    delete cleanedOptions.suppressUnauthorizedRedirect;

    let lastError;

    for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(new Error('Request timeout')), timeoutMs);

      try {
        const headers = new Headers(cleanedOptions.headers || {});
        const token = getAuthToken();

        if (token) headers.set('Authorization', `Bearer ${token}`);
        if (!(cleanedOptions.body instanceof FormData) && cleanedOptions.body !== undefined && cleanedOptions.body !== null) {
          headers.set('Content-Type', 'application/json');
        }

        const config = {
          credentials: 'include',
          ...cleanedOptions,
          headers,
          signal: controller.signal,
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
          const error = new Error(payload?.message || (response.status >= 500 ? 'Server is starting, please wait...' : 'Request failed'));
          error.status = response.status;
          error.payload = payload;
          error.isRecoverable = isRecoverable(response.status);
          throw error;
        }

        if (response.status === 204) return {};
        return payload?.data ?? payload;
      } catch (error) {
        lastError = error;
        const status = error.status || 0;
        const unauthorized = status === 401 || status === 403;
        if (unauthorized) {
          clearAuth({ redirect: !suppressUnauthorizedRedirect });
        }

        const isAbort = error.name === 'AbortError';
        const recoverable = error.isRecoverable || isAbort || isRecoverable(status);
        const canRetry = attempt < maxRetries && recoverable && !unauthorized;
        if (!canRetry) break;

        if (!error.message || error.message === 'Request failed') {
          error.message = status >= 500 || isAbort ? 'Server is starting, please wait...' : error.message;
        }

        await wait(retryDelayMs * (attempt + 1));
      } finally {
        clearTimeout(timeoutId);
      }
    }

    throw lastError || new Error('Request failed');
  }

  async function login(credentials) {
    const data = await request('/auth/login', { method: 'POST', body: credentials, suppressUnauthorizedRedirect: true });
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
      await request('/auth/logout', { method: 'POST', suppressUnauthorizedRedirect: true });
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
    if (user) setAuth(user, getAuthToken());
    return user;
  }

  async function getProducts(params = {}) {
    const data = await request(`/products${buildQuery(params)}`);
    return data?.products ? data : { products: data || [] };
  }
  async function getProductDetails(id) { const data = await request(`/products/${id}`); return data?.product || data; }
  async function searchProducts(search) { const data = await request(`/products/search${buildQuery({ q: search })}`); return data?.products || data || []; }
  async function getFeaturedProducts(limit = 8) { const data = await request(`/products/featured${buildQuery({ limit })}`); return data?.products || data || []; }
  async function getTrendingProducts(limit = 8) { const data = await request(`/products/trending${buildQuery({ limit })}`); return data?.products || data || []; }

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
  async function getOrderDetails(orderId) { const data = await request(`/orders/${orderId}`); return data?.order || data; }
  async function trackOrder(orderId) { const data = await request(`/orders/track/${orderId}`); return data?.order || data; }
  async function placeOrder(payload) {
    const data = await request('/orders/place', { method: 'POST', body: payload });
    return data?.order || data;
  }

  async function applyCoupon(code, subtotal) {
    return request('/coupons/apply', { method: 'POST', body: { code, subtotal } });
  }

  async function getAdminDashboard() { return request('/admin/dashboard'); }
  async function getAdminUsers(params = {}) { return request(`/admin/users${buildQuery(params)}`); }
  async function getAdminProducts(params = {}) { return request(`/products${buildQuery(params)}`); }
  async function getAdminOrders(params = {}) { return request(`/admin/orders${buildQuery(params)}`); }
  async function getAdminAnalytics() { return request('/admin/analytics'); }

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
    getProductDetails,
    searchProducts,
    getFeaturedProducts,
    getTrendingProducts,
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
    getOrderDetails,
    trackOrder,
    placeOrder,
    applyCoupon,
    getAdminDashboard,
    getAdminUsers,
    getAdminProducts,
    getAdminOrders,
    getAdminAnalytics,
  };
})();
