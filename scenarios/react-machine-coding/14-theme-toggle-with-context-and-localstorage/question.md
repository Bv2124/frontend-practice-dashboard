# Theme toggle with Context and localStorage

The page is already styled with CSS variables: setting `data-theme="dark"` on the `<html>` element switches the colours (see `styles.css`). Your job is in **`ThemeContext.js`**: build the provider and the hook. `App.js` already uses them, with a header toggle deep inside the component tree (this is why we use context instead of passing props down).

## Requirements
1. `ThemeContext.js` exports `ThemeProvider` and `useTheme()`.
2. `useTheme()` returns `{ theme, toggleTheme }` where `theme` is `"light"` or `"dark"`. Using it outside a `ThemeProvider` throws a clear error.
3. The initial theme is the saved one from `localStorage` (key `theme`). If nothing valid is saved, use the OS preference (`prefers-color-scheme: dark`), otherwise `"light"`.
4. Whenever the theme changes: set `document.documentElement.dataset.theme` and save it to `localStorage`.
5. Toggling switches light and dark. The toggle button label says which theme you switch **to**.
6. The choice survives a reload (use the preview's refresh button): no flash of the wrong theme.
7. `localStorage` can throw (private mode, blocked storage): the app must still work.
8. The context value is memoized.

## Acceptance checklist
- [ ] Click the toggle: colours change to dark and the label changes
- [ ] The text `Current theme: dark` (read via `useTheme` in another component) updates too
- [ ] Reload the preview: the same theme is still active
- [ ] Toggling twice returns to light
- [ ] Remove `<ThemeProvider>` from `App.js` temporarily: you get a clear `useTheme must be used inside <ThemeProvider>` error
