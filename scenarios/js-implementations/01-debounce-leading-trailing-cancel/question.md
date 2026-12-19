# debounce (leading, trailing, cancel)

Implement `debounce(fn, wait, options)` from scratch (no lodash).

`debounce` returns a new function. Calls to it are **postponed** until `wait` ms have passed since the **last** call.

## Requirements

1. `debounce(fn, wait, { leading = false, trailing = true } = {})` returns a debounced function.
2. **Trailing** (default): after a burst of calls, `fn` runs once, `wait` ms after the last call, with the **arguments of the last call**.
3. **Leading**: when `leading: true`, the first call of a burst runs `fn` immediately. 
4. With `leading: true` and `trailing: true`, `fn` runs again at the end of the burst **only if there was at least one more call** after the leading one (one single call must not run `fn` twice).
5. Every new call restarts the `wait` timer.
6. `fn` is called with the same `this` and arguments that the debounced function received.
7. `debounced.cancel()` drops any pending call and resets the state.
8. `debounced.flush()` runs a pending trailing call right now (if there is one).

## Examples

| Code | Result |
|---|---|
| `d = debounce(fn, 30)`; `d(1); d(2); d(3)`; wait 60 ms | `fn` ran once with `3` |
| `d = debounce(fn, 30, { leading: true, trailing: false })`; `d(1); d(2); d(3)` | `fn(1)` ran at once, never again |
| `d = debounce(fn, 30, { leading: true })`; `d(1); d(2); d(3)`; wait 60 ms | `fn(1)` at once, then `fn(3)` |
| `d(1); d.cancel()`; wait 60 ms | `fn` never ran |
| `d(1); d.flush()` | `fn(1)` ran right away |

Edit `index.js`. The bottom of the file prints labelled results so you can check your work.
