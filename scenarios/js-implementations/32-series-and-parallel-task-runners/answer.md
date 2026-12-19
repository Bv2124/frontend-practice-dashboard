# Series and parallel task runners

**`series` runs async tasks one by one; `parallel` starts them all at once.** Choosing between them is about dependencies, load and speed.

## Analogy
**Series** is a single cashier serving a line: one customer at a time. **Parallel** is opening all the tills at once: everyone is served together, and the total time is that of the slowest customer.

## Key points
- Tasks are **functions**. If you pass already started promises you have lost control of when they start.
- `series`: `for...of` plus `await` inside. Total time is the SUM of durations.
- `parallel`: `Promise.all(tasks.map((t) => t()))`. Total time is the MAX of durations, and results keep input order.
- Use series when tasks depend on each other or share a limited resource. Use parallel for independent I/O.
- Fail fast: `Promise.all` rejects on the first error, but the other tasks keep running (JS cannot cancel a promise).
- Use `Promise.allSettled` to get every outcome, or a promise pool to cap the concurrency.
- Wrap each call so a synchronous throw becomes a rejection.

## What to say in the interview
"For series I loop and `await` each task, so the next one starts only when the previous is done and a failure stops the loop. For parallel I start every task immediately with `map` and combine them with `Promise.all`, which keeps input order and rejects on the first error. If I needed a cap on concurrency I would use a pool."

## Common mistakes
- `tasks.forEach(async (t) => await t())`: forEach does not wait, so it is not series.
- Passing promises (`[fetch(a), fetch(b)]`) instead of functions and expecting series.
- Using `await` inside `map` and expecting sequential behaviour.
- Forgetting that after a `Promise.all` rejection the other tasks still run.

## Common follow-up questions
- Implement `waterfall` and `race`.
- Add a concurrency limit (promise pool).
- How would you cancel the remaining tasks with `AbortController`?
