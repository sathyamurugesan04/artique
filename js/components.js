/**
 * Artique — shared navbar/footer renderer + small UI bindings
 */
(() => {
  "use strict";

  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  function activeFile() {
    return window.location.pathname.split("/").pop() || "index.html";
  }

  function renderNavbar() {
    const mount = document.getElementById("appNav");
    if (!mount) return;

    const isLoggedIn = localStorage.getItem('artique_user') === 'true';
    const storedName = localStorage.getItem('artique_name') || 'User';
    const count = window.Artique?.cartCount?.() ?? 0;
    const lang = window.Artique?.getLang?.() || "en";

    const items = [
      { href: "index.html", key: "nav_home" },
      { href: "marketplace.html", key: "nav_marketplace" },
      { href: "workshops.html", key: "nav_workshops" },
      { href: "community.html", key: "nav_community" },
      { href: "contact.html", key: "nav_support" },
    ];

    const file = activeFile();

    mount.innerHTML = `
      <nav class="navbar navbar-expand-lg artique-navbar fixed-top">
        <div class="container">
          <a class="navbar-brand" href="index.html">${esc(window.Artique?.t?.("brand") || "Artique")}</a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMain" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navMain">
            <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1">
              ${items
                .map((it) => {
                  const isActive = it.href === file;
                  return `<li class="nav-item"><a class="nav-link ${isActive ? "active" : ""}" href="${it.href}" data-i18n="${it.key}">${esc(window.Artique?.t?.(it.key) || it.key)}</a></li>`;
                })
                .join("")}
              <li class="nav-item">
                <a class="nav-link ${file === "cart.html" ? "active" : ""}" href="cart.html" aria-label="Cart">
                  <i class="bi bi-bag me-1"></i><span data-i18n="nav_cart">${esc(window.Artique?.t?.("nav_cart") || "Cart")}</span>
                  <span class="badge text-bg-danger ms-1 align-middle" id="navCartBadge" style="display:${count ? "inline-block" : "none"}">${count}</span>
                </a>
              </li>

              <li class="nav-item ms-lg-2">
                <button type="button" class="theme-toggle" aria-label="Toggle dark mode" title="${esc(window.Artique?.t?.("nav_darkmode") || "Dark mode")}">
                  <i class="bi bi-moon-fill"></i>
                </button>
              </li>
              <li class="nav-item dropdown ms-lg-2">
                <a class="nav-link dropdown-toggle d-flex align-items-center gap-1" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false" style="font-size:0.85rem;font-weight:600;color:var(--artique-primary);">
                  <i class="bi bi-cash-coin"></i>
                  <span id="currencyLabel">$ USD</span>
                </a>
                <ul class="dropdown-menu dropdown-menu-end border-0 shadow" style="background:#1a1513;min-width:130px;border-radius:0.75rem;padding:0.5rem;">
                  <li><button class="dropdown-item js-currency" type="button" data-currency="USD" style="color:#fff;font-size:0.85rem;border-radius:0.5rem;padding:0.5rem 1rem;">$ USD</button></li>
                  <li><button class="dropdown-item js-currency" type="button" data-currency="INR" style="color:#fff;font-size:0.85rem;border-radius:0.5rem;padding:0.5rem 1rem;">&#8377; INR</button></li>
                  <li><button class="dropdown-item js-currency" type="button" data-currency="EUR" style="color:#fff;font-size:0.85rem;border-radius:0.5rem;padding:0.5rem 1rem;">&#8364; EUR</button></li>
                  <li><button class="dropdown-item js-currency" type="button" data-currency="YEN" style="color:#fff;font-size:0.85rem;border-radius:0.5rem;padding:0.5rem 1rem;">&#165; YEN</button></li>
                </ul>
              </li>
              ${
                isLoggedIn
                  ? `<li class="nav-item dropdown ms-lg-2">
                      <a class="btn btn-artique btn-sm dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                        <i class="bi bi-person-circle me-1"></i>${esc(storedName)}
                      </a>
                      <ul class="dropdown-menu dropdown-menu-end border-0" style="background:#1a1513;border-radius:0.75rem;padding:0.5rem;">
                        <li><a class="dropdown-item" href="orders.html" style="color:#fff;font-size:0.85rem;border-radius:0.5rem;"><i class="bi bi-box me-2"></i>My Orders</a></li>
                        <li><hr class="dropdown-divider border-secondary"></li>
                        <li><button class="dropdown-item js-signout" style="color:#e07a5f;font-size:0.85rem;border-radius:0.5rem;"><i class="bi bi-box-arrow-right me-2"></i>Sign Out</button></li>
                      </ul>
                    </li>`
                  : `<li class="nav-item ms-lg-2"><a class="btn btn-artique" href="login.html">${esc(window.Artique?.t?.("nav_signin") || "Sign In")}</a></li>`
              }
            </ul>
          </div>
        </div>
      </nav>
    `;
  }

  function renderFooter() {
    const mount = document.getElementById("appFooter");
    if (!mount) return;
    mount.innerHTML = `
      <footer class="artique-footer">
        <div class="container">
          <div class="row g-4">
            <div class="col-lg-4">
              <h5 class="display-font text-white mb-3">${esc(window.Artique?.t?.("brand") || "Artique")}</h5>
              <p class="small opacity-75">Local artisans. Handmade stories. Community-first shopping.</p>
            </div>
            <div class="col-6 col-lg-2">
              <h6 class="text-white mb-3">Explore</h6>
              <ul class="list-unstyled small">
                <li class="mb-2"><a href="marketplace.html">Marketplace</a></li>
                <li class="mb-2"><a href="workshops.html">Workshops</a></li>
                <li class="mb-2"><a href="community.html">Community</a></li>
              </ul>
            </div>
            <div class="col-6 col-lg-2">
              <h6 class="text-white mb-3">Account</h6>
              <ul class="list-unstyled small">
                <li class="mb-2"><a href="login.html">Sign In</a></li>
                <li class="mb-2"><a href="cart.html">Cart</a></li>
                <li class="mb-2"><a href="orders.html">Orders</a></li>
                <li class="mb-2"><a href="messages.html">Messages</a></li>
              </ul>
            </div>
            <div class="col-6 col-lg-2">
              <h6 class="text-white mb-3">Support</h6>
              <ul class="list-unstyled small">
                <li class="mb-2"><a href="contact.html">Contact</a></li>
                <li class="mb-2"><a href="contact.html#faq">FAQ</a></li>
              </ul>
            </div>
          </div>
          <hr class="border-secondary opacity-25 my-4">
          <p class="small text-center mb-0 opacity-75">&copy; 2026 Artique. All rights reserved.</p>
        </div>
      </footer>
    `;
  }

  function bindNavbarActions() {
    // Currency dropdown hover effect
    document.querySelectorAll('.dropdown-menu .dropdown-item').forEach(item => {
      item.addEventListener('mouseover', () => { item.style.background = 'rgba(224,122,95,0.12)'; });
      item.addEventListener('mouseout',  () => { item.style.background = 'transparent'; });
    });

    document.querySelectorAll(".js-lang").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.Artique?.setLang?.(btn.dataset.lang || "en");
        renderNavbar();
        bindNavbarActions();
        updateCartBadge();
      });
    });

    document.querySelectorAll(".js-signout").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.Artique?.signOut?.();
        localStorage.removeItem('artique_user');
        localStorage.removeItem('artique_name');
        window.location.href = "index.html";
      });
    });

    // Currency switcher handler
    document.querySelectorAll(".js-currency").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cur = btn.dataset.currency;
        window.Artique?.currency?.set?.(cur);
      });
    });
  }

  function updateCartBadge() {
    const badge = document.getElementById("navCartBadge");
    if (!badge) return;
    const count = window.Artique?.cartCount?.() ?? 0;
    badge.textContent = String(count);
    badge.style.display = count ? "inline-block" : "none";
  }

  function applyI18nInPlace() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      el.textContent = window.Artique?.t?.(key) || el.textContent;
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderNavbar();
    renderFooter();
    bindNavbarActions();
    applyI18nInPlace();
    updateCartBadge();
    window.Artique?.initImages?.(document);
    try {
      const theme = document.documentElement.getAttribute("data-theme") || (window.Artique?.getPreferredTheme?.() ?? "light");
      window.Artique?.updateThemeIcon?.(theme);
    } catch {}

    window.addEventListener("artique:cart-changed", updateCartBadge);
    window.addEventListener("artique:session-changed", () => {
      renderNavbar();
      bindNavbarActions();
      updateCartBadge();
    });
  });
})();
