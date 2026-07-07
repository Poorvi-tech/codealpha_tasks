/**
 * utils.js — ShopNova Utility Library
 *
 * Pure helper functions. No side-effects on import.
 * All exported via the global Utils object.
 */

const Utils = (() => {

  /* ═══════════════════════════════════════════
     1. DOM HELPERS
  ═══════════════════════════════════════════ */

  /**
   * Shorthand query selector
   * @param {string} selector
   * @param {Element|Document} [ctx=document]
   * @returns {Element|null}
   */
  const $ = (selector, ctx = document) => ctx.querySelector(selector);

  /**
   * Shorthand query selector all (returns real Array)
   * @param {string} selector
   * @param {Element|Document} [ctx=document]
   * @returns {Element[]}
   */
  const $$ = (selector, ctx = document) =>
    Array.from(ctx.querySelectorAll(selector));

  /**
   * Create an element with optional attributes and children
   * @param {string} tag
   * @param {Object} [attrs={}]
   * @param {string|Node|(string|Node)[]} [children]
   * @returns {HTMLElement}
   */
  function createElement(tag, attrs = {}, children) {
    const el = document.createElement(tag);
    Object.entries(attrs).forEach(([key, val]) => {
      if (key === 'class') el.className = val;
      else if (key === 'html')  el.innerHTML  = val;
      else if (key === 'text')  el.textContent = val;
      else if (key.startsWith('data-')) el.setAttribute(key, val);
      else el[key] = val;
    });
    if (children) {
      [].concat(children).forEach(child => {
        el.appendChild(
          typeof child === 'string' ? document.createTextNode(child) : child
        );
      });
    }
    return el;
  }

  /**
   * Add or remove a class based on a condition
   * @param {Element} el
   * @param {string}  cls
   * @param {boolean} condition
   */
  function toggleClass(el, cls, condition) {
    el.classList.toggle(cls, Boolean(condition));
  }

  /**
   * Smoothly scroll to an element
   * @param {string|Element} target  — CSS selector or Element
   * @param {number} [offsetY=80]   — offset in px (for fixed navbar)
   */
  function scrollTo(target, offsetY = 80) {
    const el = typeof target === 'string' ? $(target) : target;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - offsetY;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  /* ═══════════════════════════════════════════
     2. FORMATTING HELPERS
  ═══════════════════════════════════════════ */

  /**
   * Format a number as currency
   * @param {number} amount
   * @param {string} [currency='USD']
   * @param {string} [locale='en-US']
   * @returns {string}  e.g. "$1,299.99"
   */
  function formatCurrency(amount, currency = 'USD', locale = 'en-US') {
    return new Intl.NumberFormat(locale, {
      style:    'currency',
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  }

  /**
   * Format a large number with abbreviations (1.2K, 3.4M)
   * @param {number} num
   * @returns {string}
   */
  function formatNumber(num) {
    if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + 'M';
    if (num >= 1_000)     return (num / 1_000    ).toFixed(1) + 'K';
    return String(num);
  }

  /**
   * Truncate a string and append ellipsis
   * @param {string} str
   * @param {number} [maxLength=80]
   * @returns {string}
   */
  function truncate(str, maxLength = 80) {
    if (!str || str.length <= maxLength) return str;
    return str.slice(0, maxLength).trim() + '…';
  }

  /**
   * Slugify a string (for URLs / IDs)
   * @param {string} text
   * @returns {string}  e.g. "Hello World!" → "hello-world"
   */
  function slugify(text) {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  /**
   * Capitalise first letter of each word
   * @param {string} str
   * @returns {string}
   */
  function titleCase(str) {
    return str
      .toLowerCase()
      .split(' ')
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  }

  /* ═══════════════════════════════════════════
     3. DATE / TIME HELPERS
  ═══════════════════════════════════════════ */

  /**
   * Return a human-readable relative time string
   * @param {Date|string|number} date
   * @returns {string}  e.g. "3 days ago"
   */
  function timeAgo(date) {
    const now      = Date.now();
    const then     = new Date(date).getTime();
    const diffSecs = Math.floor((now - then) / 1000);

    const intervals = [
      { label: 'year',   secs: 31536000 },
      { label: 'month',  secs: 2592000  },
      { label: 'week',   secs: 604800   },
      { label: 'day',    secs: 86400    },
      { label: 'hour',   secs: 3600     },
      { label: 'minute', secs: 60       }
    ];

    for (const { label, secs } of intervals) {
      const count = Math.floor(diffSecs / secs);
      if (count >= 1) return `${count} ${label}${count > 1 ? 's' : ''} ago`;
    }
    return 'just now';
  }

  /**
   * Format a date with Intl.DateTimeFormat
   * @param {Date|string|number} date
   * @param {Object} [options]
   * @returns {string}
   */
  function formatDate(date, options = { year: 'numeric', month: 'long', day: 'numeric' }) {
    return new Intl.DateTimeFormat('en-US', options).format(new Date(date));
  }

  /* ═══════════════════════════════════════════
     4. FUNCTION HELPERS
  ═══════════════════════════════════════════ */

  /**
   * Debounce — delays function execution until after `wait` ms
   * @param {Function} fn
   * @param {number}   wait  (ms)
   * @returns {Function}
   */
  function debounce(fn, wait = 300) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), wait);
    };
  }

  /**
   * Throttle — ensures fn is called at most once per `limit` ms
   * @param {Function} fn
   * @param {number}   limit (ms)
   * @returns {Function}
   */
  function throttle(fn, limit = 200) {
    let lastRun = 0;
    return function (...args) {
      const now = Date.now();
      if (now - lastRun >= limit) {
        lastRun = now;
        fn.apply(this, args);
      }
    };
  }

  /**
   * Simple deep clone via JSON (works for plain objects/arrays)
   * @template T
   * @param {T} obj
   * @returns {T}
   */
  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  /* ═══════════════════════════════════════════
     5. VALIDATION HELPERS
  ═══════════════════════════════════════════ */

  /** @param {string} email */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /** @param {string} phone */
  function isValidPhone(phone) {
    return /^[\+]?[\d\s\-\(\)]{7,15}$/.test(phone.trim());
  }

  /** @param {string} str */
  function isEmpty(str) {
    return !str || str.trim().length === 0;
  }

  /* ═══════════════════════════════════════════
     6. STORAGE HELPERS
  ═══════════════════════════════════════════ */

  /**
   * Safe localStorage wrapper
   */
  const storage = {
    get(key, fallback = null) {
      try {
        const val = localStorage.getItem(key);
        return val !== null ? JSON.parse(val) : fallback;
      } catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); return true; }
      catch { return false; }
    },
    remove(key)  { localStorage.removeItem(key); },
    clear()      { localStorage.clear(); }
  };

  /* ═══════════════════════════════════════════
     7. COLOUR / RATING HELPERS
  ═══════════════════════════════════════════ */

  /**
   * Generate star HTML from a rating number
   * @param {number} rating   0–5
   * @param {number} [max=5]
   * @returns {string} HTML string
   */
  function renderStars(rating, max = 5) {
    const full  = Math.floor(rating);
    const half  = rating % 1 >= 0.5 ? 1 : 0;
    const empty = max - full - half;
    return [
      '★'.repeat(full),
      half  ? '½' : '',
      '☆'.repeat(empty)
    ].join('');
  }

  /**
   * Calculate percentage discount
   * @param {number} original
   * @param {number} sale
   * @returns {number}  integer percentage (e.g. 25)
   */
  function discountPercent(original, sale) {
    if (!original || original <= sale) return 0;
    return Math.round(((original - sale) / original) * 100);
  }

  /* ═══════════════════════════════════════════
     8. ARRAY HELPERS
  ═══════════════════════════════════════════ */

  /**
   * Shuffle an array (Fisher-Yates)
   * @template T
   * @param {T[]} arr
   * @returns {T[]}
   */
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /**
   * Group array of objects by a key
   * @template T
   * @param {T[]} arr
   * @param {keyof T} key
   * @returns {Object.<string, T[]>}
   */
  function groupBy(arr, key) {
    return arr.reduce((acc, item) => {
      const group = String(item[key]);
      (acc[group] = acc[group] || []).push(item);
      return acc;
    }, {});
  }

  /**
   * Get unique values from array
   * @template T
   * @param {T[]} arr
   * @param {Function} [keyFn]
   * @returns {T[]}
   */
  function unique(arr, keyFn = x => x) {
    const seen = new Set();
    return arr.filter(item => {
      const key = keyFn(item);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  /* ═══════════════════════════════════════════
     9. URL HELPERS
  ═══════════════════════════════════════════ */

  /**
   * Parse URL query parameters into an object
   * @param {string} [url=window.location.search]
   * @returns {Object}
   */
  function parseQuery(url = window.location.search) {
    return Object.fromEntries(new URLSearchParams(url).entries());
  }

  /**
   * Build a query string from an object
   * @param {Object} params
   * @returns {string}
   */
  function buildQuery(params) {
    return '?' + new URLSearchParams(
      Object.entries(params).filter(([, v]) => v !== null && v !== undefined)
    ).toString();
  }

  /* ═══════════════════════════════════════════
     10. MISC
  ═══════════════════════════════════════════ */

  /**
   * Generate a random ID
   * @param {string} [prefix='id']
   * @returns {string}
   */
  function uid(prefix = 'id') {
    return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
  }

  /**
   * Copy text to clipboard; returns Promise<boolean>
   * @param {string} text
   * @returns {Promise<boolean>}
   */
  async function copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback for older browsers
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    }
  }

  /**
   * Wait for `ms` milliseconds (Promise-based sleep)
   * @param {number} ms
   * @returns {Promise<void>}
   */
  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

  /* ─── Public API ─── */
  return {
    $, $$, createElement, toggleClass, scrollTo,
    formatCurrency, formatNumber, truncate, slugify, titleCase,
    timeAgo, formatDate,
    debounce, throttle, deepClone,
    isValidEmail, isValidPhone, isEmpty,
    storage,
    renderStars, discountPercent,
    shuffle, groupBy, unique,
    parseQuery, buildQuery,
    uid, copyToClipboard, sleep
  };
})();

window.Utils = Utils;
