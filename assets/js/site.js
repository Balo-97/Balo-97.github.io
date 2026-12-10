/* Shared behaviour for every page: the light/dark toggle, the CV's print
   button and the current year in the footer. The theme itself is applied
   before the page draws, by the short script in each page's <head>. */
(function () {
  var root = document.documentElement;
  var themeColor = document.querySelector('meta[name="theme-color"]');
  var paper = { light: "#f5f1e8", dark: "#14120f" };

  function savedTheme() {
    try { return localStorage.getItem("theme"); } catch (e) { return null; }
  }

  function applyTheme(theme, remember) {
    root.setAttribute("data-theme", theme);
    if (themeColor) themeColor.setAttribute("content", paper[theme]);
    if (remember) {
      try { localStorage.setItem("theme", theme); } catch (e) { /* private mode: the choice lasts for this page only */ }
    }
    var next = theme === "dark" ? "light" : "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      button.setAttribute("aria-label", "Switch to " + next + " mode");
      button.setAttribute("title", "Switch to " + next + " mode");
    });
  }

  applyTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light", false);

  document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
    button.addEventListener("click", function () {
      applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
    });
  });

  // Until the visitor picks a theme, follow their system setting as it changes.
  if (window.matchMedia) {
    var system = window.matchMedia("(prefers-color-scheme: dark)");
    var follow = function (event) {
      var saved = savedTheme();
      if (saved !== "light" && saved !== "dark") applyTheme(event.matches ? "dark" : "light", false);
    };
    if (system.addEventListener) system.addEventListener("change", follow);
    else if (system.addListener) system.addListener(follow);
  }

  document.querySelectorAll("[data-print]").forEach(function (button) {
    button.addEventListener("click", function () { window.print(); });
  });

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
