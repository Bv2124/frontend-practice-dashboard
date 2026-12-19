# Promise.race polyfill

Implement `promiseRace(iterable)` like the native `Promise.race`. Do **not** call `Promise.race` inside your code.

The returned promise settles **as soon as the first input settles**, with the same value or reason.

## Requirements

1. Takes an iterable of promises or plain values.
2. Fulfils with the value of the first input that fulfils **if it settles first**.
3. Rejects with the reason of the first input that rejects **if it settles first**. (A fast rejection beats a slow success.)
4. Plain values count as already settled. When several inputs are already settled, the first one in input order wins.
5. An empty iterable returns a promise that **stays pending forever**.
6. A non iterable argument makes the returned promise reject with a `TypeError`.

## Examples

| Input | Result |
|---|---|
| `[delay(30, "slow"), delay(10, "fast")]` | resolves `"fast"` |
| `[delay(30, "slow"), failAfter(10, "boom")]` | rejects `"boom"` |
| `["now", delay(10, "later")]` | resolves `"now"` |
| `[]` | never settles |

Typical use: a timeout.

```js
promiseRace([fetchData(), rejectAfter(3000, new Error("timeout"))]);
```

Edit `index.js`. The demo at the bottom prints labelled results.
