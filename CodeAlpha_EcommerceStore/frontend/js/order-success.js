(() => {
  'use strict';

  const { $, storage } = window.Utils;
  const params = new URLSearchParams(window.location.search);
  const orderNumber = params.get('order') || `SN-${Date.now().toString().slice(-6)}`;

  function init() {
    const message = $('#success-message');
    const orderEl = $('#order-number');
    const deliveryEl = $('#delivery-date');

    if (message) message.textContent = `Your order ${orderNumber} is confirmed and being prepared for dispatch.`;
    if (orderEl) orderEl.textContent = orderNumber;
    if (deliveryEl) deliveryEl.textContent = getEstimatedDelivery();

    $('#download-invoice')?.addEventListener('click', () => {
      const blob = new Blob([`Order ${orderNumber}\nEstimated Delivery: ${getEstimatedDelivery()}`], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `invoice-${orderNumber}.txt`;
      link.click();
      URL.revokeObjectURL(url);
      if (window.Toast) {
        window.Toast.show({ title: 'Invoice ready', message: 'Your download has started.', type: 'success' });
      }
    });

    confettiBurst();
  }

  function getEstimatedDelivery() {
    const date = new Date();
    date.setDate(date.getDate() + 5);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  function confettiBurst() {
    const colors = ['#4F46E5', '#7C3AED', '#06B6D4', '#F59E0B'];
    const container = document.body;
    for (let i = 0; i < 22; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.top = '-20px';
      piece.style.background = colors[i % colors.length];
      piece.style.setProperty('--drift', `${(Math.random() - 0.5) * 200}px`);
      container.appendChild(piece);
      setTimeout(() => piece.remove(), 1600);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
