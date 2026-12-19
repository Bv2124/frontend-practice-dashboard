# useLocalStorage

Write a `useLocalStorage` hook that works like `useState` but persists the value in `window.localStorage`.

## API
```js
const [value, setValue] = useLocalStorage(key, initialValue);
```

| Part | Meaning |
|---|---|
| `key` | `string` storage key |
| `initialValue` | Used when the key is missing or unreadable |
| `value` | Current value (any JSON serialisable data) |
| `setValue(next)` | Value **or** updater `prev => next`, same as `useState` |

## Behaviour
| Situation | Result |
|---|---|
| First visit, key missing | `value === initialValue`; nothing is written until the first `setValue` |
| `setValue("dark")` | State updates, `localStorage[key] === '"dark"'` |
| Page reload | `value` is restored from storage |
| Stored text is invalid JSON | Falls back to `initialValue`, **does not throw** |
| `localStorage` throws (private mode, quota) | State still updates in memory, **does not throw** |
| `setValue(prev => prev + 1)` | Works like `useState` |
| Another tab changes the same key | This tab updates too (`storage` event) |
| Two components use the same key in one tab | Both show the same value |

## Requirements
1. Hook in `useLocalStorage.js`, named export.
2. Lazy initial read (do not touch storage on every render).
3. Clean up every event listener.
4. The demo shows **two components sharing the key** `theme`, plus a separate note stored under another key.

> The `storage` event only fires in the **other** tabs. For the same tab you need your own custom event.
