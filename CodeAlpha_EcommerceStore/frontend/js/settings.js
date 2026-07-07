(() => {
  'use strict';

  const { $, storage } = window.Utils;
  const api = window.ShopNovaAPI;
  const themeKey = 'shopnova-theme';

  function init() {
    renderSettings();
    bindEvents();
  }

  function bindEvents() {
    $('#theme-toggle-setting')?.addEventListener('change', e => {
      const theme = e.target.checked ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', theme);
      storage.set(themeKey, theme);
      if (window.Toast) {
        window.Toast.show({ title: 'Theme updated', message: 'Your preference has been saved.', type: 'success' });
      }
    });

    $('#logout-btn')?.addEventListener('click', async () => {
      try {
        await api.logout();
      } finally {
        window.location.href = 'login.html';
      }
    });
  }

  function renderSettings() {
    const theme = storage.get(themeKey, 'light');
    $('#theme-toggle-setting').checked = theme === 'dark';
  }

  document.addEventListener('DOMContentLoaded', init);
})();
