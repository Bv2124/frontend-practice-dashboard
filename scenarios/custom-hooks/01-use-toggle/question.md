# useToggle

Write a custom hook `useToggle` that manages a boolean flag, then reuse it in two different components.

## API
```js
const [value, toggle] = useToggle(initialValue = false);
```

| Part | Type | Meaning |
|---|---|---|
| `initialValue` | `boolean` (optional, default `false`) | Starting value |
| `value` | `boolean` | Current value |
| `toggle(next?)` | `function` | No argument: flips the value. Boolean argument: sets exactly that value |

## Behaviour
| Call | Before | After |
|---|---|---|
| `toggle()` | `false` | `true` |
| `toggle()` | `true` | `false` |
| `toggle(true)` | `false` | `true` |
| `toggle(true)` | `true` | `true` (no flip) |
| `toggle(false)` | `true` | `false` |
| `onClick={toggle}` (event passed in) | `false` | `true` (an event is **not** a boolean, so it flips) |

## Requirements
1. Put the hook in `useToggle.js` and export it as a **named** export.
2. `toggle` must keep the **same identity** between renders (safe to put in dependency arrays or pass to `React.memo` children).
3. Never read a stale value, even when `toggle()` is called twice in the same event handler.
4. The demo in `App.js` already uses the hook in **two places** (a dropdown and a modal). Make both work with your hook.

> Open `useToggle.js`, finish the hook, and watch the demo come alive.
