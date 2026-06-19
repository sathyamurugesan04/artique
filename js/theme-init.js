(function () {
  var key = "artique-theme";
  var stored = localStorage.getItem(key);
  var theme =
    stored ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);
})();
