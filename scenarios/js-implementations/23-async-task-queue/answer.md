# Async task queue

**An async task queue accepts tasks over time and runs them in order with a limited concurrency.** Think upload managers, API rate limiting, or sequential animations.

## Analogy
A **single till supermarket**: customers (tasks) join the line whenever they like, the cashier serves them in order, and each customer gets their own receipt (their own promise).

## Key points
- `add` wraps the task in a new promise and stores `{ task, resolve, reject }` in a FIFO array.
- A private `#next()` pump starts tasks while `running < concurrency`.
- When a task finishes (success OR failure) decrement `running` and pump again. Use `finally`.
- Errors belong to the task's own promise. They must not break the queue.
- `onIdle()` lets callers await "everything done" without keeping every promise.
- Difference from a promise pool: the pool gets all tasks up front, the queue accepts tasks forever.

## What to say in the interview
"Each `add` returns its own promise and pushes a job into an array. A pump function starts jobs while there is spare concurrency. When a job settles I free the slot and pump again, so the queue drains itself. Failures reject only that job's promise. `onIdle` resolves once running and waiting are both zero."

## Common mistakes
- Forgetting to pump again after a task finishes (queue stalls).
- Decrementing only on success, so one failure leaks a slot forever.
- Letting a rejected task crash the whole queue.
- Using `shift()` on huge arrays without noticing O(n) cost (a linked list or head index fixes it).

## Common follow-up questions
- How do you add priorities, pause, resume and clear?
- How would you add a rate limit (N tasks per second)?
- How do you stop tasks that never settle from blocking the queue?
