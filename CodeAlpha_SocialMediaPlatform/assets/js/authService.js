/**
 * CodeAlpha Social Media Platform - Auth Service
 * Handles user authentication and profile management.
 */

class AuthService {
  /**
   * Register a new user
   */
  static async register(name, username, email, password) {
    const response = await window.API.post('/auth/register', {
      name, username, email, password
    });
    if (response.success && response.token) {
      window.API.setToken(response.token);
    }
    return response.data;
  }

  /**
   * Login user
   */
  static async login(email, password) {
    const response = await window.API.post('/auth/login', {
      email, password
    });
    if (response.success && response.token) {
      window.API.setToken(response.token);
    }
    return response.data;
  }

  /**
   * Logout user
   */
  static async logout() {
    try {
      await window.API.post('/auth/logout');
    } catch (e) {
      console.warn("Logout request failed, but clearing local token anyway");
    } finally {
      window.API.removeToken();
    }
  }

  /**
   * Get current user profile
   */
  static async getProfile() {
    try {
      const response = await window.API.get('/auth/profile');
      return response.data;
    } catch (error) {
      return null;
    }
  }

  /**
   * Update user profile
   */
  static async updateProfile(formData) {
    // formData should be an instance of FormData to handle image uploads
    const response = await window.API.put('/auth/profile', formData);
    return response.data;
  }

  /**
   * Check if user is logged in
   */
  static isLoggedIn() {
    return !!window.API.getToken();
  }
}

window.authService = AuthService;
