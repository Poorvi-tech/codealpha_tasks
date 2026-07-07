/**
 * theme.js — ShopNova Dark / Light Mode Manager
 *
 * Responsibilities:
 *  - Read saved preference from localStorage
 *  - Apply correct theme on initial load (flash-free)
 *  - Toggle theme on user action
 *  - Sync with OS preference (prefers-color-scheme)
 *  - Expose global ThemeManager API
 */

const ThemeManager = (() => {
  /* ─── Constants ─── */
  const STORAGE_KEY   = 'shopnova-theme';
  const DARK_VALUE    = 'dark';
  const LIGHT_VALUE   = 'light';
  const DATA_ATTR     = 'data-theme';
  const ROOT          = document.documentElement;

  /* ─── State ─── */
  let currentTheme = LIGHT_VALUE;

  /* ─── Helpers ─── */

  /**
   * Detect the OS-level colour preference.
   * @returns {'dark'|'light'}
   */
  function getSystemPreference() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? DARK_VALUE
      : LIGHT_VALUE;
  }

  /**
   * Read the persisted preference.
   * Falls back to OS preference when nothing is saved.
   * @returns {'dark'|'light'}
   */
  function getSavedTheme() {
    return localStorage.getItem(STORAGE_KEY) || getSystemPreference();
  }

  /**
   * Apply a theme to the document root and update all toggle buttons.
   * @param {'dark'|'light'} theme
   */
  function applyTheme(theme) {
    currentTheme = theme;
    ROOT.setAttribute(DATA_ATTR, theme);
    localStorage.setItem(STORAGE_KEY, theme);

    // Update every theme-toggle button's icon and aria-label
    document.querySelectorAll('.theme-toggle').forEach(btn => {
      const isDark = theme === DARK_VALUE;
      btn.innerHTML      = isDark ? '☀️' : '🌙';
      btn.title          = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
      btn.setAttribute('aria-label', btn.title);
    });
  }

  /**
   * Toggle between dark and light.
   */
  function toggle() {
    applyTheme(currentTheme === DARK_VALUE ? LIGHT_VALUE : DARK_VALUE);
  }

  /**
   * Initialise — must be called on DOMContentLoaded.
   */
  function init() {
    applyTheme(getSavedTheme());

    // Wire up all theme-toggle buttons
    document.querySelectorAll('.theme-toggle').forEach(btn => {
      btn.addEventListener('click', toggle);
    });

    // React to OS preference changes at runtime
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
      // Only follow the OS if the user has not set a manual preference
      if (!localStorage.getItem(STORAGE_KEY)) {
        applyTheme(e.matches ? DARK_VALUE : LIGHT_VALUE);
      }
    });
  }

  /* ─── Public API ─── */
  return { init, toggle, applyTheme, getCurrent: () => currentTheme };
})();

// Run on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', ThemeManager.init);
} else {
  ThemeManager.init();
}

// Expose globally for external use
window.ThemeManager = ThemeManager;
