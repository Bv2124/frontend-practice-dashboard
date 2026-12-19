# Promise.race polyfill

**`Promise.race` settles with whichever input settles first.** The result can be a success or a failure.

## Analogy
A **sprint race**: the first runner over the line wins, and nobody cares whether that runner fell over or finished cleanly. The others keep running, but the result is already decided.

## Key points
- `new Promise((resolve, reject) => items.forEach(item => Promise.resolve(item).then(resolve, reject)))`.
- A promise settles only once, so later `resolve` / `reject` calls are ignored. No counters or flags are needed.
- `Promise.resolve(item)` handles plain values and thenables. A plain value wins by input order because its reaction is queued first.
- Empty input: the promise never settles. This matches the native method.
- The losers are **not cancelled**. To stop work use `AbortController`.
- Classic use: timeout wrapper `race([request, timeoutPromise])`. Remember to clear the timer when the request wins.
- `Promise.any` is different: it ignores rejections and waits for the first fulfilment.

## What to say in the interview
"I return a new promise and pass its `resolve` and `reject` to every input through `Promise.resolve(item).then(resolve, reject)`. The first input to settle wins because a promise can only settle once. An empty array stays pending forever, like the native one, and the losing promises are not cancelled."

## Common mistakes
- Only wiring `resolve` and forgetting `reject` (a fast failure would be missed).
- Adding a flag or counter that is not needed.
- Returning an immediately resolved promise for empty input.
- Believing the slower promises are cancelled.
- Forgetting to clear the timer in a timeout wrapper.

## Common follow-up questions
- How to implement a timeout with race?
- How to cancel the slow request?
- `race` vs `any`?
