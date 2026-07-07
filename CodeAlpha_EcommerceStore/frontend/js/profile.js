(() => {
  'use strict';

  const { $, storage } = window.Utils;
  const api = window.ShopNovaAPI;
  const store = window.ShopStore;

  function init() {
    if (!api?.getAuthToken()) {
      window.location.href = 'login.html';
      return;
    }

    bindEvents();
    loadProfile();
  }

  function bindEvents() {
    $('#edit-profile-toggle')?.addEventListener('click', () => $('#profile-form').classList.toggle('hidden'));
    $('#profile-form')?.addEventListener('submit', saveProfile);
    $('#logout-btn')?.addEventListener('click', handleLogout);
  }

  async function handleLogout() {
    const btn = $('#logout-btn');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Logging out…';
    }

    try {
      await api.logout();
    } catch (error) {
      console.warn('Logout API failed, clearing local session.', error);
      api.clearAuth();
    } finally {
      window.location.href = 'login.html';
    }
  }

  async function loadProfile() {
    let user = api.getAuthState()?.user || storage.get('shopnova-current-user');
    let cart = { items: store?.getCartEntries() || [] };
    let wishlist = { products: store?.getWishlist() || [] };
    let orders = [];

    try {
      const results = await Promise.allSettled([
        api.getMe(),
        api.getCart(),
        api.getWishlist(),
        api.getOrders(),
      ]);

      if (results[0].status === 'fulfilled' && results[0].value) {
        user = results[0].value;
      }
      if (results[1].status === 'fulfilled' && results[1].value?.items?.length) {
        cart = results[1].value;
      }
      if (results[2].status === 'fulfilled' && results[2].value?.products?.length) {
        wishlist = results[2].value;
      }
      if (results[3].status === 'fulfilled') {
        orders = results[3].value || [];
      }
    } catch (error) {
      if (window.Toast) {
        window.Toast.show({ title: 'Some profile data unavailable', message: 'Showing saved local details.', type: 'warning' });
      }
    }

    if (!user) {
      window.location.href = 'login.html';
      return;
    }

    renderProfile({ user, cart, wishlist, orders });
  }

  function renderProfile({ user, cart, wishlist, orders }) {
    const profile = user || {};
    $('#profile-name').textContent = `${profile.firstName || ''} ${profile.lastName || ''}`.trim() || 'ShopNova Customer';
    $('#profile-email').textContent = profile.email || '—';
    $('#profile-phone').textContent = profile.phone || '—';
    $('#profile-address').textContent = profile.address || 'No address saved yet';

    $('#profile-first-name').value = profile.firstName || '';
    $('#profile-last-name').value = profile.lastName || '';
    $('#profile-email-input').value = profile.email || '';
    $('#profile-phone-input').value = profile.phone || '';
    $('#profile-address-input').value = profile.address || '';

    const wishlistCount = (wishlist?.products || store?.getWishlist() || []).length;
    const cartCount = (cart?.items || store?.getCartEntries() || []).reduce((sum, item) => sum + (item.quantity || 1), 0);

    $('#wishlist-count').textContent = wishlistCount;
    $('#orders-count').textContent = (orders || []).length;
    $('#cart-count').textContent = cartCount;
    $('#reward-points').textContent = profile.rewardPoints || 0;

    $('#address-list').innerHTML = (profile.addresses || []).length
      ? profile.addresses.map(address => `<div class="info-item"><strong>${address}</strong></div>`).join('')
      : '<div class="info-item"><strong>No saved addresses yet</strong></div>';

    $('#payment-list').innerHTML = (profile.payments || []).length
      ? profile.payments.map(payment => `<div class="info-item"><strong>${payment}</strong></div>`).join('')
      : '<div class="info-item"><strong>No payment methods saved</strong></div>';

    store?.syncBadge();
  }

  async function saveProfile(event) {
    event.preventDefault();
    const payload = {
      firstName: $('#profile-first-name').value.trim(),
      lastName: $('#profile-last-name').value.trim(),
      email: $('#profile-email-input').value.trim(),
      phone: $('#profile-phone-input').value.trim(),
      address: $('#profile-address-input').value.trim(),
    };

    try {
      await api.updateProfile(payload);
      $('#profile-form').classList.add('hidden');
      await loadProfile();
      if (window.Toast) {
        window.Toast.show({ title: 'Profile updated', message: 'Your details were saved.', type: 'success' });
      }
    } catch (error) {
      if (window.Toast) {
        window.Toast.show({ title: 'Profile update failed', message: error.message, type: 'danger' });
      }
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
