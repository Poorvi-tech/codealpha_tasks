/**
 * CodeAlpha Social Media Platform - Configuration
 * Automatically detects environment and sets API base URL.
 */

const CONFIG = {
  // Determine if we are running on localhost
  isLocalhost: window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1',
  
  // Base URLs
  LOCAL_API_URL: 'http://localhost:5000/api',
  PROD_API_URL: 'https://socialmedia-platform-bckm.onrender.com/api',
  
  // App settings
  TOKEN_KEY: 'codealpha_jwt_token',
};

// Set API URL based on environment
CONFIG.API_URL = CONFIG.isLocalhost ? CONFIG.LOCAL_API_URL : CONFIG.PROD_API_URL;

// Make globally available
window.CONFIG = CONFIG;
