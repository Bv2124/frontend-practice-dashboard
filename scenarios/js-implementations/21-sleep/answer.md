# sleep

**`sleep(ms)` turns `setTimeout` into a promise so async code can pause with `await`.** It is the "hello world" of promisifying a callback API.

## Analogy
A **kitchen timer** that hands you a ticket. You wait with the ticket (`await`) and when the timer rings the ticket becomes valid and you continue.

## Key points
- `return new Promise((resolve) => setTimeout(resolve, ms))`.
- The timer is a **minimum** delay, not a guarantee: the event loop may be busy.
- `await sleep()` pauses only the current async function, not the whole program.
- Promisify pattern: wrap the callback API, call `resolve` or `reject` from the callback.
- `timeout(promise, ms)` is `Promise.race([promise, rejectAfter(ms)])`. Clear the timer afterwards.
- Node also has `require("node:timers/promises").setTimeout`.

## What to say in the interview
"I wrap `setTimeout` in a promise and resolve from the callback. The delay is a minimum because the callback waits in the macrotask queue. For a timeout wrapper I race the promise against a timer that rejects, and I clear the timer in `finally` so it does not keep the process alive."

## Common mistakes
- Calling `setTimeout(resolve(), ms)`, which resolves immediately.
- Using `await sleep` inside `forEach` and expecting it to wait.
- Forgetting to clear the timer in a timeout wrapper.
- Blocking with a busy `while` loop instead of a timer.

## Common follow-up questions
- How do you make sleep abortable?
- How would you implement `debounce` with it?
- What is the difference between microtasks and macrotasks here?
