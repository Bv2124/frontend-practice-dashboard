# useTimeout

Write a custom hook `useTimeout(callback, delay)` that runs `callback` **once**, `delay` ms after mount, and lets the component cancel or restart it. The demo shows two components using it: auto-dismissing toasts (which pause while hovered) and a "Saved" badge.

You edit **`useTimeout.js`**. `App.js` is the demo and is already finished.

## API

```js
const { reset, clear } = useTimeout(callback: () => void, delay: number | null)
```

| Part | Meaning |
|---|---|
| `callback` | Runs once when the timer fires. It must always be the **latest** callback (no stale closure). |
| `delay` | Milliseconds until the callback fires. `null` disables the timer completely. |
| `reset()` | Cancels the pending timer and starts a new one with the current `delay`. |
| `clear()` | Cancels the pending timer. Does nothing if it already fired. |

## Requirements
1. The timer starts automatically when the component mounts (and when `delay` changes).
2. The callback runs once, using the latest version of the function.
3. `clear()` prevents the callback from running. `reset()` restarts the countdown from zero.
4. Unmounting cancels the timer (no callback after unmount).
5. `reset` and `clear` keep the same identity between renders as long as `delay` does not change (safe to use in effects and event handlers).

## Expected behaviour
| Action | Result |
|---|---|
| Toast with `duration 3000`, user does nothing | `onClose` fires after 3 s |
| User hovers the toast (`clear()`), then leaves (`reset()`) | timer is cancelled while hovering, then a full 3 s starts again |
| `delay = null` | nothing is scheduled |
| Toast removed after 1 s | no callback fires later |
