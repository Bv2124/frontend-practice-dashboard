# useLocalStorage

**`useLocalStorage` is `useState` whose value survives page reloads because it is mirrored into `window.localStorage` as JSON.** A robust version never throws, supports updater functions and stays in sync across components and tabs.

## Analogy
A **notebook in your pocket**. `useState` is your short-term memory (forgotten on reload). `useLocalStorage` also writes things down in the notebook, so tomorrow you can read them back. If the notebook is missing or the writing is illegible, you simply start fresh.

## Key points
- **Lazy initialiser**: `useState(() => read())` reads storage once, not on every render.
- Storage holds **strings**. Use `JSON.stringify` to write and `JSON.parse` to read.
- Wrap both in `try/catch`: corrupt JSON, private browsing and full quota all throw.
- Support the updater form, because users expect it from a `useState` look alike.
- The **`storage` event** fires only in other tabs. Dispatch a custom event to sync components inside the same tab.
- Always remove the listeners in the effect cleanup.
- `useCallback` for the setter keeps its identity stable. Use a ref for the latest value to avoid stale closures.

## What to say in the interview
"I initialise lazily from storage with a safe JSON parse, and fall back to the initial value on any error. The setter accepts a value or an updater, writes to storage in a try/catch and notifies listeners. To keep two components or two tabs in sync I subscribe to the `storage` event plus a custom same-tab event, and I remove those listeners on unmount. In SSR frameworks I would read in an effect to avoid a hydration mismatch."

## Common mistakes
- Calling `JSON.parse(localStorage.getItem(key))` on every render (slow) or without `try/catch` (crash on bad data).
- Forgetting that `getItem` returns `null` for missing keys.
- Not removing event listeners (memory leak, double updates in StrictMode).
- Storing secrets or tokens. localStorage is readable by any script on the page (XSS).
- Writing to storage inside the render body (a side effect during render).

## Common follow-up questions
- Why does `storage` not fire in the same tab? (By spec it fires for other documents only.)
- How do you handle SSR? (No `window` on the server: read after mount or use `useSyncExternalStore` with a server snapshot.)
- localStorage vs sessionStorage vs cookies vs IndexedDB?
- How would you version or expire stored data?
