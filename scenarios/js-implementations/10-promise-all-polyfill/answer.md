# Promise.all polyfill

**`Promise.all` waits for every promise to fulfil, or fails fast on the first rejection.** The result array keeps the input order.

## Analogy
A **group order at a restaurant**: the waiter brings all dishes together once the last one is ready (in the order of the menu, not the order they were cooked). If the kitchen says "we are out of the main dish", the whole order is cancelled at once.

## Key points
- Return a new `Promise`. The executor holds a `results` array and a `remaining` counter.
- `Promise.resolve(item)` converts plain values and thenables into real promises.
- Store `results[index] = value`. Using `push` gives the wrong order because promises finish at different times.
- Decrement `remaining` on every fulfilment. At 0, `resolve(results)`.
- Pass `reject` straight to `.then(onFulfilled, reject)`. Calling `reject` more than once is harmless, only the first call counts.
- Empty input: `remaining` is 0 from the start, so resolve at once with `[]`.
- Spread (`[...iterable]`) inside the executor makes a non iterable turn into a rejected promise (errors thrown in the executor become rejections).
- The other promises are NOT cancelled. They keep running, their results are just ignored.

## What to say in the interview
"I return a new promise, convert each input with `Promise.resolve`, and save each result at its index while counting down the pending ones. When the counter reaches zero I resolve with the array. The first rejection calls `reject` straight away. Empty input resolves with an empty array immediately."

## Common mistakes
- Using `results.push(value)` (wrong order).
- Comparing `results.length` to the input length with sparse assignment (holes make it wrong). Use a counter.
- Forgetting the empty array case: the promise would never settle.
- Not wrapping plain values (`item.then is not a function`).
- Calling `Promise.all` inside the polyfill.

## Common follow-up questions
- `all` vs `allSettled` vs `race` vs `any`?
- Does a rejection cancel the other requests?
- How would you limit concurrency?
