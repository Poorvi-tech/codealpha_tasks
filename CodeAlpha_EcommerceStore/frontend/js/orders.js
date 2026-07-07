(() => {
  'use strict';

  const { $, formatCurrency } = window.Utils;
  const api = window.ShopNovaAPI;
  const currency = 'USD';

  let orders = [];

  async function init() {
    if (!api?.getAuthToken()) {
      window.location.href = 'login.html';
      return;
    }

    try {
      orders = await api.getOrders();
      render();
    } catch (error) {
      $('#orders-list').innerHTML = '<div class="empty-state empty-state--card"><div class="empty-state__icon">📦</div><h3>Unable to load orders.</h3><p>Please refresh and try again.</p></div>';
      console.error(error);
    }
  }

  function render() {
    const list = $('#orders-list');
    const count = $('#order-count');
    if (!list) return;

    if (!orders.length) {
      list.innerHTML = '<div class="empty-state empty-state--card"><div class="empty-state__icon">📦</div><h3>No orders yet</h3><p>Your recent purchases will appear here.</p></div>';
      count.textContent = '0 orders';
      return;
    }

    count.textContent = `${orders.length} orders`;
    list.innerHTML = orders.map(order => {
      const statusClass = order.orderStatus === 'delivered' ? 'pill--success' : order.orderStatus === 'cancelled' ? 'pill--danger' : 'pill--accent';
      const product = order.products?.[0];
      return `
        <article class="order-card reveal">
          <div class="order-card__header">
            <div>
              <p class="order-card__number">${order.orderNumber || order.id}</p>
              <p class="order-card__date">${new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
            <span class="pill ${statusClass}">${order.orderStatus || 'Processing'}</span>
          </div>
          <div class="order-card__body">
            <div class="order-card__media product-card__image--headphones"></div>
            <div class="order-card__details">
              <h3>${product?.title || product?.name || 'Premium product'}</h3>
              <p>${order.products?.length || 1} item(s) • ${formatCurrency(order.grandTotal || order.total || 0, currency)}</p>
            </div>
          </div>
          <div class="order-card__actions">
            <button class="btn btn-outline btn-sm">Invoice</button>
            <button class="btn btn-outline btn-sm">Track Order</button>
            <button class="btn btn-primary btn-sm" data-reorder="true" data-order-id="${order._id || order.id}">Reorder</button>
          </div>
        </article>`;
    }).join('');
  }

  document.addEventListener('click', async e => {
    const reorder = e.target.closest('[data-reorder]');
    if (!reorder) return;
    const order = orders.find(item => (item._id || item.id) === reorder.dataset.orderId);
    if (!order) return;

    try {
      await Promise.all((order.products || []).map(item => api.addToCart(item.product || item._id, item.quantity || 1)));
      if (window.Toast) {
        window.Toast.show({ title: 'Reordered', message: 'Items added to your cart.', type: 'success' });
      }
    } catch (error) {
      if (window.Toast) {
        window.Toast.show({ title: 'Reorder failed', message: error.message, type: 'danger' });
      }
    }
  });

  document.addEventListener('DOMContentLoaded', init);
})();
