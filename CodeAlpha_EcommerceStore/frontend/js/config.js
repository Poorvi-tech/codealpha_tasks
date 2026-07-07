(() => {
  'use strict';

  const hostname = window.location.hostname;
  const isLocal = hostname === 'localhost' || hostname === '127.0.0.1';

  const defaults = {
    development: {
      apiBaseUrl: 'http://localhost:5000/api/v1',
      requestTimeoutMs: 30000,
      requestRetryCount: 5,
      requestRetryDelayMs: 2000,
    },
    production: {
      apiBaseUrl: 'https://ecommerce-store-9nf7.onrender.com/api/v1',
      requestTimeoutMs: 35000,
      requestRetryCount: 5,
      requestRetryDelayMs: 2500,
    },
  };

  const mode = isLocal ? 'development' : 'production';

  // Allow optional overrides when deploying static hosting.
  const runtimeConfig = window.__SHOPNOVA_CONFIG__ || {};
  const merged = {
    mode,
    ...defaults[mode],
    ...runtimeConfig,
  };

  window.ShopNovaConfig = merged;
})();
