# Promise.allSettled polyfill

Implement `promiseAllSettled(iterable)` like the native `Promise.allSettled`. Do **not** call it inside your code.

It waits until **every** input has finished (fulfilled or rejected) and reports what happened to each one.

## Requirements

1. Takes an iterable of promises or plain values and returns a promise.
2. Resolves with an array, **same order as the input**.
3. Fulfilled input becomes `{ status: "fulfilled", value }`.
4. Rejected input becomes `{ status: "rejected", reason }`.
5. The returned promise **never rejects** because of a rejected input. It waits for all of them.
6. An empty iterable resolves with `[]`.
7. A non iterable argument makes the returned promise reject with a `TypeError`.

## Examples

| Input | Result |
|---|---|
| `[Promise.resolve(1), Promise.reject("no"), 3]` | `[{status:"fulfilled",value:1}, {status:"rejected",reason:"no"}, {status:"fulfilled",value:3}]` |
| `[]` | `[]` |
| `[delay(30, "slow"), Promise.reject("fast")]` | waits 30 ms, then both results (rejected one is second) |

Edit `index.js`. The demo at the bottom prints labelled results.
