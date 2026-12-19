# Promise pool with concurrency limit

**A promise pool runs many async tasks but keeps only N of them in flight at any time.** It protects servers and browsers from hundreds of simultaneous requests.

## Analogy
A **bank with 3 tellers**: a hundred customers may be waiting, but only 3 are served at once. When a teller finishes, the next customer in line steps up immediately.

## Key points
- Start `limit` **workers**. Each worker loops: grab the next task index, `await` it, store the result, repeat.
- A shared `next` counter is safe because JavaScript runs one piece of code at a time.
- Write `results[index]` so the order is preserved.
- `Promise.all(workers)` resolves when all workers ran out of tasks, and rejects on the first failure.
- Use `Math.min(limit, tasks.length)` workers so you do not spawn useless ones.
- Tasks must be **functions**, not already started promises. A promise is already running.

## What to say in the interview
"I create `limit` async workers that share an index. Each worker pulls the next task, awaits it and writes the result at its index, until the list is exhausted. `Promise.all` over the workers gives me ordered results and propagates the first error. A slot is refilled the moment a task finishes, which is faster than batching."

## Common mistakes
- Passing promises instead of functions (they already started).
- Processing in batches of N and waiting for the slowest of each batch.
- Pushing results in completion order instead of index order.
- Not validating `limit` (0 would hang forever).

## Common follow-up questions
- How do you keep running after a failure and collect errors (like `allSettled`)?
- How do you add per task retries or a timeout?
- How would you do this with an async iterator or a queue class?
