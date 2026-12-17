/* Theme switching for the whole site.
 *
 * Load this in <head> (not deferred) so the theme is applied before the
 * first paint — otherwise visitors see a flash of the wrong palette.
 *
 *   <script src="shared/theme.js"></script>
 *
 * Colors themselves live in theme.css. This file only decides which of its
 * two palette blocks is active, and renders the floating toggle button.
 */
(function () {
  const STORAGE_KEY = "theme";
  const root = document.documentElement;
  const mql = window.matchMedia("(prefers-color-scheme: light)");

  function stored() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch (e) {
      // Private browsing or blocked storage — fall back to the system setting.
      return null;
    }
  }

  function systemTheme() {
    return mql.matches ? "light" : "dark";
  }

  function apply(theme) {
    root.setAttribute("data-theme", theme);
  }

  // Run immediately, before the body renders.
  apply(stored() || systemTheme());

  // Follow the OS while the visitor hasn't made an explicit choice.
  const onSystemChange = function () {
    if (!stored()) apply(systemTheme());
  };
  if (mql.addEventListener) mql.addEventListener("change", onSystemChange);
  else if (mql.addListener) mql.addListener(onSystemChange);

  const toggleMarkup = `
    <svg class="icon-moon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2Z"
            stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
    </svg>
    <svg class="icon-sun" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" stroke-width="1.8" />
      <path d="M12 2.6v2.1M12 19.3v2.1M4.2 4.2l1.5 1.5M18.3 18.3l1.5 1.5M2.6 12h2.1M19.3 12h2.1M4.2 19.8l1.5-1.5M18.3 5.7l1.5-1.5"
            stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
    </svg>`;

  function mountToggle() {
    if (document.querySelector(".theme-toggle")) return;

    const btn = document.createElement("button");
    btn.className = "theme-toggle";
    btn.type = "button";
    btn.innerHTML = toggleMarkup;

    function sync() {
      const isLight = root.getAttribute("data-theme") === "light";
      btn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
      btn.setAttribute("title", isLight ? "Switch to dark mode" : "Switch to light mode");
      btn.setAttribute("aria-pressed", isLight ? "true" : "false");
    }

    btn.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      apply(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {
        // Preference just won't persist; the switch still works for this visit.
      }
      sync();
    });

    sync();
    document.body.appendChild(btn);

    // Keep the icon honest if the OS theme changes mid-visit.
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountToggle);
  } else {
    mountToggle();
  }
})();
