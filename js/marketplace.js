/**
 * Artique — Marketplace search, filter, gallery, product details
 */

(function () {
  "use strict";

  const FALLBACK_IMG =
    (window.Artique && window.Artique.FALLBACK_IMG) ||
    "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&h=450&q=80";

  function getProductsSafe() {
    return (window.Artique && window.Artique.getProducts && window.Artique.getProducts()) || [];
  }

  let productModal = null;

  function imgTag(src, alt) {
  return `<img src="${src}" alt="${alt}" loading="lazy">`;
}

  function capitalize(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function getProductById(id) {
    return getProductsSafe().find((p) => Number(p.id) === Number(id));
  }

  function openProductDetail(id) {
    const p = getProductById(id);
    if (!p) return;

    const titleEl = document.getElementById("productDetailTitle");
    const imgEl = document.getElementById("productDetailImage");
    const catEl = document.getElementById("productDetailCategory");
    const artisanEl = document.getElementById("productDetailArtisan");
    const descEl = document.getElementById("productDetailDesc");
    const priceEl = document.getElementById("productDetailPrice");
    const ratingEl = document.getElementById("productDetailRating");

    if (titleEl) titleEl.textContent = p.name;
    if (imgEl) {
      imgEl.src = p.image;
      imgEl.alt = p.name;
    }
    if (catEl) catEl.textContent = capitalize(p.category);
    if (artisanEl) artisanEl.textContent = "by " + p.artisan;
    if (descEl) descEl.textContent = p.description;
    if (priceEl) {
      const curr = localStorage.getItem('artique_currency') || 'USD';
      const rate = { USD: 1, INR: 83.5, EUR: 0.92, YEN: 149.5 }[curr] || 1;
      const sym = { USD: '$', INR: '₹', EUR: '€', YEN: '¥' }[curr] || '$';
      priceEl.textContent = curr === 'YEN' ? sym + Math.round(p.price * rate) : sym + (p.price * rate).toFixed(2);
    }
    if (ratingEl) {
      ratingEl.innerHTML = `<i class="bi bi-star-fill text-warning"></i> ${p.rating} rating`;
    }

    if (!productModal) {
      const el = document.getElementById("productDetailModal");
      if (el) productModal = new bootstrap.Modal(el);
    }
    productModal?.show();
  }

  function renderProducts(list) {
    const grid = document.getElementById("productGrid");
    if (!grid) return;

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="col-12 empty-state">
          <i class="bi bi-search display-4 text-muted-artique"></i>
          <p class="mt-3 text-muted-artique mb-3">No products match your search. Try different filters.</p>
          <button type="button" class="btn btn-outline-artique" id="emptyClearFilters">Clear all filters</button>
        </div>`;
      document.getElementById("emptyClearFilters")?.addEventListener("click", clearAllFilters);
      return;
    }

    const wishlist = new Set(((window.Artique && window.Artique.getWishlist && window.Artique.getWishlist()) || []).map(Number));
    grid.innerHTML = list
      .map(
        (p) => `
      <div class="col-sm-6 col-lg-4 product-card" data-category="${p.category}" data-name="${p.name.toLowerCase()}" data-artisan="${p.artisan.toLowerCase()}">
        <article class="artique-card">
          ${imgTag(p.image, p.name)}
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-start gap-2">
              <span class="badge badge-craft rounded-pill mb-2">${capitalize(p.category)}</span>
              <button class="btn btn-sm btn-light border-artique js-wishlist" type="button" data-product-id="${p.id}" aria-label="Wishlist">
                <i class="bi ${wishlist.has(Number(p.id)) ? "bi-heart-fill text-danger" : "bi-heart"}"></i>
              </button>
            </div>
            <h5 class="mb-1">${p.name}</h5>
            <p class="text-muted-artique small mb-2">by ${p.artisan}</p>
            <div class="d-flex justify-content-between align-items-center">
                <span class="product-price fw-bold text-artique-primary" data-usd="${p.price}">$${p.price}</span>
              <span class="small"><i class="bi bi-star-fill text-warning"></i> ${p.rating}</span>
            </div>
            <div class="d-grid gap-2 mt-3">
              <button class="btn btn-artique btn-sm btn-view-details" type="button" data-product-id="${p.id}">View Details</button>
              <button class="btn btn-outline-artique btn-sm js-add-cart" type="button" data-product-id="${p.id}"><i class="bi bi-bag-plus me-1"></i>Add to Cart</button>
            </div>
          </div>
        </article>
      </div>`
      )
      .join("");
  }

  function matchPriceRange(price, range) {
    if (!range || range === "all") return true;
    if (range === "under50") return price < 50;
    if (range === "50-100") return price >= 50 && price <= 100;
    if (range === "over100") return price > 100;
    return true;
  }

  function filterProducts() {
    const query = (document.getElementById("searchInput")?.value || "").toLowerCase().trim();
    const category = document.getElementById("categoryFilter")?.value || "all";
    const priceRange = document.getElementById("priceFilter")?.value || "all";
    const sort = document.getElementById("sortFilter")?.value || "default";

    const products = getProductsSafe();
    let filtered = products.filter((p) => {
      const matchCat = category === "all" || p.category === category;
      const matchPrice = matchPriceRange(p.price, priceRange);
      const matchSearch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.artisan.toLowerCase().includes(query) ||
        p.category.includes(query);
      return matchCat && matchSearch && matchPrice;
    });

    if (sort === "price-low") filtered.sort((a, b) => a.price - b.price);
    else if (sort === "price-high") filtered.sort((a, b) => b.price - a.price);
    else if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);

    renderProducts(filtered);
    const countEl = document.getElementById("resultCount");
    if (countEl) countEl.textContent = `${filtered.length} product${filtered.length !== 1 ? "s" : ""} found`;
  }

  function openLightbox(imgSrc, title) {
    const img = document.getElementById("lightboxImage");
    const titleEl = document.getElementById("lightboxTitle");
    if (img) {
      img.src = imgSrc;
      img.alt = title || "";
    }
    if (titleEl) titleEl.textContent = title || "";
    const el = document.getElementById("lightboxModal");
    if (el) bootstrap.Modal.getOrCreateInstance(el).show();
  }

  function initGallery() {
    const gallery = document.getElementById("productGallery");
    if (!gallery) return;

    const products = getProductsSafe();
    gallery.innerHTML = products
      .slice(0, 6)
      .map(
        (p) => `
      <div class="col-6 col-md-4 gallery-item" role="button" tabindex="0" data-img="${p.image}" data-title="${p.name}" aria-label="View ${p.name}">
        ${imgTag(p.image, p.name)}
        <div class="gallery-overlay"><span>${p.name}</span></div>
      </div>`
      )
      .join("");

    gallery.addEventListener("click", (e) => {
      const item = e.target.closest(".gallery-item");
      if (!item) return;
      openLightbox(item.dataset.img, item.dataset.title);
    });

    gallery.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const item = e.target.closest(".gallery-item");
      if (!item) return;
      e.preventDefault();
      openLightbox(item.dataset.img, item.dataset.title);
    });
  }

  function initProductGridClicks() {
    const grid = document.getElementById("productGrid");
    if (!grid) return;

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn-view-details");
      if (btn) {
        e.preventDefault();
        openProductDetail(btn.dataset.productId);
      }

      const addBtn = e.target.closest(".js-add-cart");
      if (addBtn) {
        if (!localStorage.getItem('artique_user')) {
          window.location.href = 'login.html';
          return;
        }
        const id = addBtn.dataset.productId;
        window.Artique?.addToCart?.(id, 1);
        window.Artique?.showToast?.(window.Artique?.t?.("toast_added_cart") || "Added to cart");
      }

      const wBtn = e.target.closest(".js-wishlist");
      if (wBtn) {
        const id = wBtn.dataset.productId;
        const added = window.Artique?.toggleWishlist?.(id);
        const icon = wBtn.querySelector("i");
        if (icon) icon.className = `bi ${added ? "bi-heart-fill text-danger" : "bi-heart"}`;
        window.Artique?.showToast?.(
          added ? window.Artique?.t?.("toast_added_wishlist") : window.Artique?.t?.("toast_removed_wishlist"),
          "info"
        );
      }
    });
  }

  function applyQueryFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    const search = document.getElementById("searchInput");
    if (q && search) {
      search.value = q;
      filterProducts();
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderProducts(getProductsSafe());
    initGallery();
    initProductGridClicks();
    applyQueryFromUrl();

    const cartBtn = document.getElementById("productDetailCartBtn");
    if (cartBtn) {
      cartBtn.addEventListener("click", () => {
        if (!localStorage.getItem('artique_user')) {
          window.location.href = 'login.html';
          return;
        }
        const title = document.getElementById("productDetailTitle")?.textContent || "";
        const products = getProductsSafe();
        const match = products.find((p) => p.name === title);
        if (match) window.Artique?.addToCart?.(match.id, 1);
        window.Artique?.showToast?.(window.Artique?.t?.("toast_added_cart") || "Added to cart");
        productModal?.hide();
      });
    }

    function clearAllFilters() {
      const search = document.getElementById("searchInput");
      const cat = document.getElementById("categoryFilter");
      const price = document.getElementById("priceFilter");
      const sort = document.getElementById("sortFilter");
      if (search) search.value = "";
      if (cat) cat.value = "all";
      if (price) price.value = "all";
      if (sort) sort.value = "default";
      filterProducts();
    }

    window.Artique = window.Artique || {};
    window.Artique.clearMarketplaceFilters = clearAllFilters;

    const clearBtn = document.getElementById("clearFilters");
    if (clearBtn) clearBtn.addEventListener("click", clearAllFilters);

    ["searchInput", "categoryFilter", "priceFilter", "sortFilter"].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("input", filterProducts);
      if (el.tagName === "SELECT") el.addEventListener("change", filterProducts);
    });
  });
})();
