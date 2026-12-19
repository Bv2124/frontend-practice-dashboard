# EventEmitter

Implement a minimal `EventEmitter` class (like Node's `events` module).

## API

| Method | Behaviour |
|---|---|
| `on(event, fn)` | Register `fn` for `event`. Returns `this` (chainable). |
| `off(event, fn)` | Remove that exact listener. Returns `this`. Removing an unknown listener does nothing. |
| `once(event, fn)` | Like `on`, but `fn` runs at most one time. `off(event, fn)` must also cancel it. |
| `emit(event, ...args)` | Call every listener with `args`, in registration order. Returns `true` if at least one listener ran, otherwise `false`. |

## Examples

| Code | Result |
|---|---|
| `e.on("a", fn); e.emit("a", 1, 2)` | `fn(1, 2)` runs, `emit` returns `true` |
| `e.emit("nobody")` | returns `false`, no error |
| `e.once("a", fn); e.emit("a"); e.emit("a")` | `fn` runs once |
| a listener that calls `off` on itself while emitting | the other listeners still run |

Edit `starter/index.js`. The demo at the bottom prints labelled results.
