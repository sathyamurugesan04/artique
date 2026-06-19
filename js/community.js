// js/community.js — Artique Community Page Interactions
(() => {
  'use strict';

  // ── Helpers ──────────────────────────────────────────────
  const getModal = (id) => {
    const el = document.getElementById(id);
    return el ? bootstrap.Modal.getOrCreateInstance(el) : null;
  };

  // ── Filter Tabs ──────────────────────────────────────────
  const initFilters = () => {
    const tabs = document.querySelectorAll('.filter-tab');
    const cols = document.querySelectorAll('.story-col');
    if (!tabs.length || !cols.length) return;

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Update active tab
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const cat = tab.dataset.cat;

        cols.forEach(col => {
          if (cat === 'all' || col.dataset.cat === cat) {
            col.style.display = '';
            col.style.animation = 'fadeIn 0.3s ease';
          } else {
            col.style.display = 'none';
          }
        });
      });
    });
  };

  // ── Story Modal ──────────────────────────────────────────
  const initStoryCards = () => {
    const storyModal  = getModal('storyModal');
    const titleEl     = document.getElementById('storyModalTitle');
    const catEl       = document.getElementById('storyModalCat');
    const bodyEl      = document.getElementById('storyModalBody');
    if (!storyModal) return;

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.js-read-story');
      if (!btn) return;

      titleEl.textContent = btn.dataset.title || '';
      catEl.textContent = btn.dataset.cat || '';
      bodyEl.textContent = btn.dataset.body || '';
      document.getElementById('storyModalImg').src = btn.closest('.story-card').querySelector('img')?.src || '';
      document.getElementById('storyModalImg').alt = btn.dataset.title || '';

      storyModal.show();
    });
  };

  // ── Booking Modal ────────────────────────────────────────
  const initBooking = () => {
    const bookingModal = getModal('bookingModal');
    const titleEl      = document.getElementById('bookingModalTitle');
    const descEl       = document.getElementById('bookingModalDesc');
    const confirmBtn   = document.getElementById('bookingConfirm');
    if (!bookingModal) return;

    // Open modal when any event item (or its Book Spot btn) is clicked
    document.addEventListener('click', (e) => {
      const item = e.target.closest('.event-item');
      if (!item) return;

      titleEl.textContent = 'Book: ' + (item.dataset.event || 'Event');
      if (descEl) descEl.textContent = item.dataset.desc || '';

      // Clear previous inputs
      ['bookingName', 'bookingEmail'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });

      bookingModal.show();
    });

    // Confirm button
    if (confirmBtn) {
      confirmBtn.addEventListener('click', () => {
        const name  = document.getElementById('bookingName')?.value.trim();
        const email = document.getElementById('bookingEmail')?.value.trim();

        if (!name || !email) {
          confirmBtn.textContent = 'Please fill all fields!';
          confirmBtn.style.background = '#c0392b';
          setTimeout(() => {
            confirmBtn.textContent = 'Confirm Reservation';
            confirmBtn.style.background = '';
          }, 2000);
          return;
        }

        // Success feedback
        confirmBtn.textContent = '✓ Booked!';
        confirmBtn.style.background = '#2d6a4f';
        setTimeout(() => {
          bookingModal.hide();
          confirmBtn.textContent = 'Confirm Reservation';
          confirmBtn.style.background = '';
        }, 1800);
      });
    }
  };

  // ── Fade-in animation on load ────────────────────────────
  const initCardAnimations = () => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(12px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      .story-col {
        animation: fadeIn 0.4s ease both;
      }
      .story-col:nth-child(1) { animation-delay: 0.05s; }
      .story-col:nth-child(2) { animation-delay: 0.12s; }
      .story-col:nth-child(3) { animation-delay: 0.19s; }
      .story-col:nth-child(4) { animation-delay: 0.26s; }
    `;
    document.head.appendChild(style);
  };

  // ── Init ─────────────────────────────────────────────────
  const init = () => {
    initFilters();
    initStoryCards();
    initBooking();
    initCardAnimations();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
