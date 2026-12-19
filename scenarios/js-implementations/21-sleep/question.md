# sleep

Implement `sleep(ms)` that returns a Promise resolving after `ms` milliseconds, so you can write `await sleep(100)`.

Then implement the bonus helper `timeout(promise, ms)`:
it resolves or rejects like `promise` if that happens within `ms`, otherwise it rejects with `Error("timeout")`.

## Requirements
- `sleep(ms)` resolves with `undefined`, and not earlier than `ms` milliseconds.
- `sleep(0)` still resolves asynchronously (never synchronously).
- `timeout` must clean up its timer when the original promise settles first.

## Examples

| Code | Result |
|---|---|
| `await sleep(50)` | continues after about 50 ms |
| `sleep(10).then(() => "done")` | resolves `"done"` |
| `await timeout(sleep(10).then(() => "fast"), 100)` | `"fast"` |
| `await timeout(sleep(100), 10)` | rejects with `Error("timeout")` |
