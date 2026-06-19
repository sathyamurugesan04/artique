/**
 * Artique — reliable image loading with fallback + timeout
 */
(function () {
  "use strict";

  const TIMEOUT_MS = 3500;

  function applyFallback(img) {
    const fb = img.getAttribute("data-fallback");
    if (!fb || img.dataset.fallbackApplied === "1") return;
    img.dataset.fallbackApplied = "1";
    img.removeAttribute("loading");
    img.src = fb;
  }

  function initImage(img) {
    if (!img || img.dataset.imgInit === "1") return;
    img.dataset.imgInit = "1";

    img.addEventListener(
      "error",
      function () {
        applyFallback(img);
      },
      { once: true }
    );

    const timer = window.setTimeout(function () {
      if (!img.complete || img.naturalWidth === 0) applyFallback(img);
    }, TIMEOUT_MS);

    img.addEventListener(
      "load",
      function () {
        window.clearTimeout(timer);
        img.classList.add("is-loaded");
      },
      { once: true }
    );

    if (img.complete && img.naturalWidth > 0) {
      window.clearTimeout(timer);
      img.classList.add("is-loaded");
    }
  }

  function initImages(root) {
    const scope = root && root.querySelectorAll ? root : document;
    scope.querySelectorAll("img").forEach(img => {
      if (img.hasAttribute("data-fallback")) {
        initImage(img);
      } else {
        if (img.complete && img.naturalWidth > 0) {
          img.classList.add("is-loaded");
        } else {
          img.addEventListener("load", function () {
            img.classList.add("is-loaded");
          }, { once: true });
        }
      }
    });
  }

  window.Artique = window.Artique || {};
  window.Artique.initImages = initImages;

  document.addEventListener("DOMContentLoaded", function () {
    initImages(document);
  });
})();
