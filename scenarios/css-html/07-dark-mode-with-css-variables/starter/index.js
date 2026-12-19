/**
 * Theme toggle (already done, you only write the CSS).
 * Clicking the button sets data-theme on <html> and remembers the choice in localStorage.
 * With no saved choice the script sets NO attribute, so the CSS prefers-color-scheme media query decides.
 */
const root = document.documentElement;
const button = document.getElementById("theme-toggle");
const KEY = "theme";

// Which theme is on screen right now: the explicit choice, or else the OS setting.
function currentTheme() {
  if (root.dataset.theme) return root.dataset.theme;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

// Only the button label and aria-pressed depend on this; the colours come from CSS.
function updateButton() {
  const dark = currentTheme() === "dark";
  button.setAttribute("aria-pressed", String(dark));
  button.textContent = dark ? "Switch to light" : "Switch to dark";
}

// Restore a saved explicit choice if there is one.
const stored = localStorage.getItem(KEY);
if (stored === "light" || stored === "dark") root.dataset.theme = stored;
updateButton();

button.addEventListener("click", () => {
  const next = currentTheme() === "dark" ? "light" : "dark";
  root.dataset.theme = next; // an explicit choice from now on
  localStorage.setItem(KEY, next);
  updateButton();
  console.log("1. theme is now", next);
});
