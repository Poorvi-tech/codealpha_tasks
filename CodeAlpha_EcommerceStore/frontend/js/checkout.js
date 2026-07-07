(() => {
  'use strict';

  const { $, formatCurrency, isValidEmail, isValidPhone } = window.Utils;
  const api = window.ShopNovaAPI;
  const currency = 'USD';

  let cartItems = [];
  let discountAmount = 0;
  let couponCode = '';

  async function init() {
    bindEvents();
    await loadCart();
  }

  function bindEvents() {
    $('#checkout-form')?.addEventListener('submit', handleSubmit);
    $('#apply-coupon')?.addEventListener('click', applyCoupon);
  }

  async function loadCart() {
    if (!api?.getAuthToken()) {
      window.location.href = 'login.html';
      return;
    }

    try {
      const data = await api.getCart();
      cartItems = (data?.items || []).map(item => ({
        product: item.product,
        quantity: Number(item.quantity || 1),
        price: Number(item.price || item.subtotal || 0),
        subtotal: Number(item.subtotal || item.price * item.quantity || 0),
      }));
      renderSummary();
    } catch (error) {
      $('#checkout-items').innerHTML = '<div class="empty-state"><div class="empty-state__icon">⚠️</div><h3>Unable to load checkout items.</h3></div>';
      console.error(error);
    }
  }

  function renderSummary() {
    const container = $('#checkout-items');
    const count = $('#summary-count');
    if (!container) return;

    if (!cartItems.length) {
      container.innerHTML = '<div class="empty-state"><div class="empty-state__icon">🛒</div><p>Your cart is empty. Add products before checkout.</p></div>';
      count.textContent = '0 items';
      updateTotals(0, 0, 0, 0);
      return;
    }

    const entries = cartItems.map(entry => {
      const product = entry.product;
      if (!product) return '';
      return `
        <div class="checkout-item">
          <div class="checkout-item__media product-card__image--${(product.title || '').toLowerCase().includes('watch') ? 'watch' : 'headphones'}"></div>
          <div class="checkout-item__details">
            <strong>${product.title || product.name || 'Premium Product'}</strong>
            <p>${entry.quantity} × ${formatCurrency(product.price || 0, currency)}</p>
          </div>
          <span>${formatCurrency(entry.subtotal || (product.price || 0) * entry.quantity, currency)}</span>
        </div>`;
    }).filter(Boolean).join('');

    container.innerHTML = entries;
    count.textContent = `${cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0)} items`;
    updateTotals();
  }

  function updateTotals(subtotalValue = calculateSubtotal(), shippingValue = calculateShipping(subtotalValue), taxValue = calculateTax(subtotalValue), discountValue = discountAmount) {
    const subtotal = $('#summary-subtotal');
    const shipping = $('#summary-shipping');
    const tax = $('#summary-tax');
    const discount = $('#summary-discount');
    const total = $('#summary-total');

    subtotal.textContent = formatCurrency(subtotalValue, currency);
    shipping.textContent = formatCurrency(shippingValue, currency);
    tax.textContent = formatCurrency(taxValue, currency);
    discount.textContent = `-${formatCurrency(discountValue, currency)}`;
    total.textContent = formatCurrency(subtotalValue + shippingValue + taxValue - discountValue, currency);
  }

  function calculateSubtotal() {
    return cartItems.reduce((sum, entry) => sum + Number(entry.subtotal || entry.price * entry.quantity || 0), 0);
  }

  function calculateShipping(subtotal) {
    if (!subtotal) return 0;
    if (subtotal > 200) return 0;
    return 12;
  }

  function calculateTax(subtotal) {
    return subtotal * 0.08;
  }

  async function applyCoupon() {
    const code = $('#coupon').value.trim().toUpperCase();
    const message = $('#coupon-message');
    if (!code) {
      message.textContent = 'Enter a coupon code to continue.';
      message.className = 'coupon-message coupon-message--error';
      return;
    }

    try {
      const response = await api.applyCoupon(code, calculateSubtotal());
      discountAmount = Number(response?.discountValue || 0);
      couponCode = code;
      message.textContent = `Coupon applied successfully! ${formatCurrency(discountAmount, currency)} off your order.`;
      message.className = 'coupon-message coupon-message--success';
      updateTotals();
    } catch (error) {
      discountAmount = 0;
      couponCode = '';
      message.textContent = error.message || 'Sorry, that coupon is not valid.';
      message.className = 'coupon-message coupon-message--error';
      updateTotals();
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = ['firstName', 'lastName', 'email', 'phone', 'country', 'state', 'city', 'zip', 'address'];
    const messages = $('#form-messages');

    let valid = true;
    const values = {};

    fields.forEach(field => {
      const el = form[field];
      if (!el) return;
      const value = el.value.trim();
      values[field] = value;
      if (!value) {
        valid = false;
        el.classList.add('field-error');
      } else {
        el.classList.remove('field-error');
      }
    });

    if (!isValidEmail(values.email)) {
      valid = false;
      form.email.classList.add('field-error');
      messages.innerHTML = '<p class="form-error">Please enter a valid email address.</p>';
      return;
    }

    if (!isValidPhone(values.phone)) {
      valid = false;
      form.phone.classList.add('field-error');
      messages.innerHTML = '<p class="form-error">Please enter a valid phone number.</p>';
      return;
    }

    if (!/^[0-9A-Za-z\- ]{3,10}$/.test(values.zip)) {
      valid = false;
      form.zip.classList.add('field-error');
      messages.innerHTML = '<p class="form-error">Please enter a valid ZIP / Postal Code.</p>';
      return;
    }

    if (!valid) {
      messages.innerHTML = '<p class="form-error">Please complete every required field.</p>';
      return;
    }

    try {
      const order = await api.placeOrder({
        shippingAddress: {
          fullName: `${values.firstName} ${values.lastName}`,
          phone: values.phone,
          addressLine1: values.address,
          addressLine2: '',
          city: values.city,
          state: values.state,
          country: values.country,
          zipCode: values.zip,
        },
        billingAddress: {
          fullName: `${values.firstName} ${values.lastName}`,
          phone: values.phone,
          addressLine1: values.address,
          addressLine2: '',
          city: values.city,
          state: values.state,
          country: values.country,
          zipCode: values.zip,
        },
        paymentMethod: form.payment?.value || 'cod',
        couponCode,
      });

      window.location.href = `order-success.html?order=${order.orderNumber || order.id}`;
    } catch (error) {
      messages.innerHTML = `<p class="form-error">${error.message || 'Unable to place your order.'}</p>`;
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
