(() => {
  'use strict';

  const { $, isValidEmail, isValidPhone } = window.Utils;
  const api = window.ShopNovaAPI;

  function init() {
    bindEvents();
    if (window.location.pathname.includes('login.html') || window.location.pathname.includes('register.html')) {
      redirectIfLoggedIn();
    }
  }

  function bindEvents() {
    $('#login-form')?.addEventListener('submit', handleLogin);
    $('#register-form')?.addEventListener('submit', handleRegister);
    $('#register-password')?.addEventListener('input', updateStrength);
    document.querySelectorAll('.password-toggle').forEach(btn => {
      btn.addEventListener('click', () => togglePassword(btn.dataset.target));
    });
  }

  async function handleLogin(event) {
    event.preventDefault();
    const email = $('#login-email').value.trim();
    const password = $('#login-password').value;
    const message = $('#form-message');
    const submit = $('#login-submit');

    if (!isValidEmail(email) || !password) {
      message.innerHTML = '<p class="form-error">Please enter a valid email and password.</p>';
      return;
    }

    submit.classList.add('loading');
    submit.textContent = 'Signing in…';

    try {
      await api.login({ email, password });
      if (window.Toast) {
        window.Toast.show({ title: 'Welcome back', message: 'You are signed in.', type: 'success' });
      }
      window.location.href = 'profile.html';
    } catch (error) {
      message.innerHTML = `<p class="form-error">${error.message || 'We could not sign you in.'}</p>`;
    } finally {
      submit.classList.remove('loading');
      submit.textContent = 'Log in';
    }
  }

  async function handleRegister(event) {
    event.preventDefault();
    const firstName = $('#first-name').value.trim();
    const lastName = $('#last-name').value.trim();
    const email = $('#register-email').value.trim();
    const phone = $('#register-phone').value.trim();
    const password = $('#register-password').value;
    const confirmPassword = $('#confirm-password').value;
    const terms = $('#terms').checked;
    const message = $('#form-message');

    if (!firstName || !lastName || !isValidEmail(email) || !isValidPhone(phone) || !password || !confirmPassword || !terms) {
      message.innerHTML = '<p class="form-error">Please fill out every field and accept the terms.</p>';
      return;
    }

    if (password.length < 8 || password !== confirmPassword) {
      message.innerHTML = '<p class="form-error">Use at least 8 characters and confirm your password.</p>';
      return;
    }

    try {
      await api.register({ firstName, lastName, email, phone, password });
      message.innerHTML = '<p class="form-success">Account created successfully.</p>';
      if (window.Toast) {
        window.Toast.show({ title: 'Account created', message: 'Your account is ready.', type: 'success' });
      }
      setTimeout(() => window.location.href = 'profile.html', 800);
    } catch (error) {
      message.innerHTML = `<p class="form-error">${error.message || 'Registration failed.'}</p>`;
    }
  }

  function updateStrength() {
    const input = $('#register-password');
    const bar = $('#strength-bar');
    if (!input || !bar) return;
    const value = input.value;
    let strength = 0;
    if (value.length >= 8) strength += 1;
    if (/[A-Z]/.test(value)) strength += 1;
    if (/\d/.test(value)) strength += 1;
    if (/[^A-Za-z0-9]/.test(value)) strength += 1;
    bar.className = `strength-meter__bar strength-${strength}`;
  }

  function togglePassword(targetId) {
    const input = $(`#${targetId}`);
    if (!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
  }

  function redirectIfLoggedIn() {
    if (api?.getAuthToken()) {
      window.location.href = 'profile.html';
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
