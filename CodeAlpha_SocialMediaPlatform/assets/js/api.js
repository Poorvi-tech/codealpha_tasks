/**
 * CodeAlpha Social Media Platform - API Wrapper
 * Handles fetch requests, JWT attachment, and common error handling.
 */

class API {
  /**
   * Get JWT token from local storage
   */
  static getToken() {
    return localStorage.getItem(window.CONFIG.TOKEN_KEY);
  }

  /**
   * Set JWT token in local storage
   */
  static setToken(token) {
    localStorage.setItem(window.CONFIG.TOKEN_KEY, token);
  }

  /**
   * Remove JWT token from local storage
   */
  static removeToken() {
    localStorage.removeItem(window.CONFIG.TOKEN_KEY);
  }

  /**
   * Base request method
   */
  static async request(endpoint, options = {}) {
    const url = `${window.CONFIG.API_URL}${endpoint}`;
    
    // Default headers
    const headers = {
      ...options.headers
    };

    // Attach token if available
    const token = this.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    // Set default content type to JSON if not sending FormData
    if (!(options.body instanceof FormData) && !headers['Content-Type']) {
      headers['Content-Type'] = 'application/json';
    }

    // If body is object and not FormData, stringify it
    if (options.body && typeof options.body === 'object' && !(options.body instanceof FormData)) {
      options.body = JSON.stringify(options.body);
    }

    try {
      const response = await fetch(url, { ...options, headers });
      const data = await response.json();

      // Handle token expiration or unauthorized access
      if (response.status === 401) {
        this.removeToken();
        // Only redirect to login if not already on auth pages
        if (window.location.hash !== '#login' && window.location.hash !== '#register') {
          window.location.hash = '#login';
          if (typeof showToast === 'function') {
            showToast("Session expired. Please login again.");
          }
        }
        throw new Error(data.message || 'Unauthorized');
      }

      if (!response.ok) {
        throw new Error(data.message || 'API Request Failed');
      }

      return data;
    } catch (error) {
      console.error(`API Error [${endpoint}]:`, error.message);
      throw error;
    }
  }

  static get(endpoint) {
    return this.request(endpoint, { method: 'GET' });
  }

  static post(endpoint, body, options = {}) {
    return this.request(endpoint, { method: 'POST', body, ...options });
  }

  static put(endpoint, body, options = {}) {
    return this.request(endpoint, { method: 'PUT', body, ...options });
  }

  static delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  }

  /**
   * Ping backend to handle Render cold starts
   */
  static async ping() {
    if (window.CONFIG.API_URL.includes('onrender.com')) {
      // Show loading toast if it takes more than 2 seconds
      const timeout = setTimeout(() => {
        if (typeof showToast === 'function') {
           showToast("Waking up server (Render cold start). This may take up to 50 seconds...", "info");
        }
      }, 2000);
      try {
        await fetch(`${window.CONFIG.API_URL}/health`);
        clearTimeout(timeout);
      } catch (e) {
        clearTimeout(timeout);
      }
    }
  }
}

window.API = API;

// Trigger cold start ping on load
setTimeout(() => {
  if (window.API.ping) window.API.ping();
}, 1000);
