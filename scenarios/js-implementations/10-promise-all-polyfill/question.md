# Promise.all polyfill

Implement `promiseAll(iterable)` so that it behaves like the native `Promise.all`. Do **not** call `Promise.all` inside it.

## Requirements

1. Takes an **iterable** (array, Set, generator...) of promises **or plain values** and returns a new promise.
2. Resolves with an array of results **in the same order as the input**, no matter which promise finishes first.
3. Rejects **immediately** with the reason of the first promise that rejects.
4. Plain values and thenables (`{ then() {} }`) are accepted; wrap them with `Promise.resolve`.
5. An empty iterable resolves with `[]`.
6. A non iterable argument (for example `5`) makes the returned promise reject with a `TypeError` (it must not throw synchronously).

## Examples

| Input | Result |
|---|---|
| `promiseAll([delay(30, "a"), delay(10, "b"), "c"])` | resolves `["a", "b", "c"]` |
| `promiseAll([delay(10, "a"), Promise.reject(new Error("x"))])` | rejects with `Error: x` |
| `promiseAll([])` | resolves `[]` |
| `promiseAll(new Set([1, Promise.resolve(2)]))` | resolves `[1, 2]` |
| `promiseAll(5)` | rejects with `TypeError` |

Edit `index.js`. The demo at the bottom prints labelled results.
