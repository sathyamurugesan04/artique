/**
 * Artique — Shared UI: navigation, dark mode, toasts
 */

(function () {
  "use strict";

  const THEME_KEY = "artique-theme";
  let delegationBound = false;

  function getPreferredTheme() {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored) return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    updateThemeIcon(theme);
  }

  function updateThemeIcon(theme) {
    document.querySelectorAll(".theme-toggle i").forEach((icon) => {
      icon.className = theme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-fill";
    });
  }

  function initTheme() {
    applyTheme(getPreferredTheme());
    if (!delegationBound) {
      delegationBound = true;
      document.addEventListener("click", (e) => {
        const btn = e.target.closest?.(".theme-toggle");
        if (!btn) return;
        const current = document.documentElement.getAttribute("data-theme");
        applyTheme(current === "dark" ? "light" : "dark");
      });
    }
  }

  function setActiveNav() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".artique-navbar .nav-link").forEach((link) => {
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#")) return;
      const linkFile = href.split("/").pop();
      link.classList.toggle("active", linkFile === path);
    });
  }

  function showToast(message, type = "success") {
    const existing = document.querySelector(".artique-toast");
    if (existing) existing.remove();

    const bg = type === "success" ? "bg-success" : type === "error" ? "bg-danger" : "bg-primary";
    const toast = document.createElement("div");
    toast.className = `artique-toast alert ${bg} text-white shadow-lg border-0`;
    toast.setAttribute("role", "alert");
    toast.innerHTML = `<div class="d-flex align-items-center gap-2"><i class="bi bi-check-circle-fill"></i><span>${message}</span></div>`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
  }

  window.Artique = window.Artique || {};
  window.Artique.showToast = showToast;
  window.Artique.applyTheme = applyTheme;
  window.Artique.getPreferredTheme = getPreferredTheme;
  window.Artique.updateThemeIcon = updateThemeIcon;

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    setActiveNav();
  });
})();
