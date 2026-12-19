# Dark mode with CSS variables

A small profile page uses hard-coded colours. Turn it into a themeable page with a **light and a dark theme** powered by CSS custom properties.

The small script in `index.js` is already written. It sets `data-theme="light"` or `data-theme="dark"` on the `<html>` element when the user clicks the toggle button, and remembers the choice in `localStorage`. **Your job is the CSS.**

## Requirements

| # | Requirement |
|---|---|
| 1 | All colours live in CSS variables defined on `:root` (background, text, muted text, card, border, accent). Components only use `var(...)`. |
| 2 | `html[data-theme="dark"]` swaps the variable values to a dark palette. |
| 3 | If the user has **not** chosen yet (no `data-theme` attribute), follow the operating system with `prefers-color-scheme`. |
| 4 | An explicit choice always beats the OS setting (a user who picked "light" on a dark OS gets light). |
| 5 | Form controls and scrollbars follow the theme (`color-scheme`). |
| 6 | Switching themes fades smoothly (a short transition on background and text colours), but not for users who prefer reduced motion. |

## Expected behaviour

| OS setting | Saved choice | Result |
|---|---|---|
| light | none | light |
| dark | none | dark |
| dark | light | light |
| light | dark | dark |

Edit `styles.css`.
