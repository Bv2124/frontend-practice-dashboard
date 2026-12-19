# Dark mode with CSS variables

**CSS custom properties (variables) let you describe a theme once as a set of named values, then swap the whole set by changing a few declarations on a parent element.** Components reference names like `var(--bg)` and never know which theme is active.

## Analogy
Paint-by-number: the drawing (components) is fixed and every area says "colour 3". Changing the paint box (variable values) repaints the whole picture at once.

## Key points
- Variables **cascade and inherit**. Define them on `:root` (the `<html>` element) and every element can read them.
- Dark theme = **override the same variable names** under `[data-theme="dark"]`. Zero component changes.
- Default to the OS with `@media (prefers-color-scheme: dark)`. Use `:root:not([data-theme="light"])` so an explicit light choice still wins.
- Persist the choice in `localStorage`; apply it with a tiny script **in `<head>`** before first paint to avoid a flash of the wrong theme.
- `color-scheme: light dark` tells the browser to theme built-in UI (scrollbars, inputs, date pickers).
- Prefer **semantic** names (`--bg`, `--text`) over literal ones (`--white`, `--gray-900`). Literal names break the moment the dark value is not white.
- Variables are live: they work in `calc()`, in media queries via the cascade, and can be changed from JS with `style.setProperty`.

## What to say in the interview
"I define semantic tokens like `--bg`, `--text`, `--card` on `:root`, and a dark set under `[data-theme='dark']`. A media query on `prefers-color-scheme` gives the system default, and the attribute overrides it, which is what a toggle sets. I also set `color-scheme` and add an inline head script to avoid a theme flash."

## Common mistakes
- Hard-coding some colours (borders, shadows, SVG fills) so they stay light in dark mode.
- Putting the media query last without `:not([data-theme])`, so it overrides the user's explicit choice.
- Applying the theme after the page paints (flash of white).
- Forgetting form controls, scrollbars and `<meta name="theme-color">`.
- Pure black (#000) backgrounds with pure white text: harsh. Use slightly lifted tones.
- Naming variables after colours instead of roles.

## Common follow-up questions
- How do you avoid FOUC / white flash? (Inline script in head that sets the attribute before the CSS paints.)
- How do you make a three way toggle (light, dark, system)? (No attribute for "system"; remove the attribute and let the media query decide.)
- Can you animate between themes? (Yes, `transition` on `background-color` and `color`; custom properties themselves are not animatable unless registered with `@property`.)
- How does `light-dark()` help? (`color: light-dark(#111, #eee)` picks by `color-scheme`, so one declaration covers both themes.)
