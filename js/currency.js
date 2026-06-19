/**
 * Artique — Currency Switcher
 * Converts all .product-price[data-usd] elements across pages
 */
(() => {
  'use strict';

  const RATES   = { USD: 1, INR: 83.5, EUR: 0.92, YEN: 149.5 };
  const SYMBOLS = { USD: '$', INR: '₹', EUR: '€', YEN: '¥' };
  const LABELS  = { USD: '$ USD', INR: '₹ INR', EUR: '€ EUR', YEN: '¥ YEN' };
  const STORAGE_KEY = 'artique_currency';

  function format(amount, code) {
    if (code === 'YEN') return SYMBOLS[code] + Math.round(amount);
    return SYMBOLS[code] + amount.toFixed(2);
  }

  function applyCurrency(code) {
    code = code || localStorage.getItem(STORAGE_KEY) || 'USD';
    const rate = RATES[code] || 1;

    // Update all price elements
    document.querySelectorAll('.product-price[data-usd]').forEach(el => {
      const base = parseFloat(el.dataset.usd);
      if (!isNaN(base)) {
        el.textContent = format(base * rate, code);
      }
    });

    // Update navbar label
    const label = document.getElementById('currencyLabel');
    if (label) label.textContent = LABELS[code] || code;
  }

  function setCurrency(code) {
    if (!RATES[code]) return;
    localStorage.setItem(STORAGE_KEY, code);
    applyCurrency(code);

    // Re-bind dropdown active state
    document.querySelectorAll('.js-currency').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.currency === code);
    });
  }

  // Expose to window.Artique
  window.Artique = window.Artique || {};
  window.Artique.currency = { set: setCurrency, apply: applyCurrency };

  // Apply on page load
  document.addEventListener('DOMContentLoaded', () => {
    const saved = localStorage.getItem(STORAGE_KEY) || 'USD';
    applyCurrency(saved);
  });

  // Re-apply after navbar renders (components.js fires session-changed)
  window.addEventListener('artique:session-changed', () => {
    const saved = localStorage.getItem(STORAGE_KEY) || 'USD';
    applyCurrency(saved);
  });
})();
