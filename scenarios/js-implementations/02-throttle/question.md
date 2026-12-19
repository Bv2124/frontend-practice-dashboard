# throttle

Implement `throttle(fn, wait, options)` from scratch.

`throttle` returns a function that runs `fn` **at most once per `wait` ms**, no matter how often it is called.

## Requirements

1. `throttle(fn, wait, { leading = true, trailing = true } = {})`.
2. **Leading** (default on): the first call runs immediately.
3. Calls during the `wait` window are ignored, but the **latest** arguments are remembered.
4. **Trailing** (default on): when the window ends, if there were ignored calls, run `fn` once with the **latest** arguments. That run starts a new window.
5. With `leading: false`, the first call does not run immediately; it runs at the end of the window (if trailing is on).
6. `fn` receives the same `this` and arguments as the throttled function.
7. `throttled.cancel()` clears the pending trailing call and resets the window.

## Examples (wait = 40 ms)

| Calls | `fn` runs with |
|---|---|
| `t(1); t(2); t(3)` at once, then wait 80 ms | `1` at once, then `3` |
| `t(1); t(2)` with `{ trailing: false }` | `1` only |
| `t(1); t(2)` with `{ leading: false }`, wait 80 ms | `2` only (after the window) |
| `t(1)`, wait 80 ms, `t(2)` | `1`, then `2` immediately (window is over) |
| `t(1); t(2); t.cancel()` | `1` only, nothing later |

Edit `index.js`. The demo at the bottom prints labelled results.
