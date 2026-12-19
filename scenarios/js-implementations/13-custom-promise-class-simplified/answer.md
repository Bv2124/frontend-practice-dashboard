# Custom Promise class (simplified)

**A promise is a state machine plus a queue of callbacks.** It starts `pending`, moves once to `fulfilled` or `rejected`, and then notifies everyone who called `then`.

## Analogy
A **restaurant buzzer**: you get the buzzer (the promise) immediately. When the food is ready (or the kitchen says "sold out"), it buzzes exactly once, and every handler you registered is called.

## Key points
- State: `pending` then `fulfilled` or `rejected`. Never changes again.
- A one shot guard in `resolve` / `reject` makes extra calls harmless.
- `then` returns a new promise so calls can be chained. Its executor stores a `run` function: called now if settled, queued if pending.
- Handlers are called with `queueMicrotask`. Promise callbacks are never synchronous (so code behaves the same whether a result is cached or not).
- Handler result goes through the **resolution procedure**: if it is an object with a `then` function (thenable), wait for it; otherwise fulfil with the value. A promise cannot resolve with itself (`TypeError`).
- A missing handler passes the value (or error) down the chain. That is why `.then().catch(...)` works.
- `catch(fn)` is `then(undefined, fn)`. `finally(fn)` calls `fn()` and then re-emits the original value or error.
- The Promises/A+ spec defines this precisely. Real engines add species, unhandled rejection tracking and more.

## What to say in the interview
"I model it as state, value and a callback list. `resolve` and `reject` are guarded so only the first call counts. `then` returns a new promise: it schedules the handler in a microtask, and whatever the handler returns is passed through a resolve procedure that unwraps thenables. Missing handlers pass the result along. `catch` and `finally` are small helpers on top of `then`."

## Common mistakes
- Running handlers synchronously.
- Returning `this` from `then` (no real chaining, and shared state).
- Forgetting to unwrap a returned promise.
- Not catching errors thrown inside handlers.
- Allowing a promise to settle twice.
- Not queueing callbacks that were added while pending.

## Common follow-up questions
- Why microtasks?
- Implement `all` or `race` on top of this?
- What is a thenable?
