# Simple observable

**An Observable is a lazy description of a stream of values over time: nothing runs until you subscribe, and you can unsubscribe to stop it.** It is a Promise that can emit many values and can be cancelled.

## Analogy
A **magazine subscription form**: filling in the form (`new Observable`) delivers nothing. When you actually subscribe, issues start arriving, and you can cancel at any time (and the publisher cleans up).

## Key points
- Store `subscribeFn`. Call it inside `subscribe` with a safe observer.
- **Safe observer**: tracks a `closed` flag. After `complete`, `error` or `unsubscribe`, ignore everything.
- **Teardown**: `subscribeFn` can return a cleanup function (clear an interval, remove a listener). Run it once when the subscription ends.
- Operators like `map` return a **new** Observable that subscribes to the source, so they compose: `source.map(f).map(g)`.
- Cold by default: every subscriber triggers its own execution.
- Versus Promise: lazy, 0..n values, cancellable, can complete without a value.

## What to say in the interview
"The Observable is a class holding a subscribe function. `subscribe` wraps the user's observer in a guard that stops delivering after complete, error or unsubscribe, runs the subscribe function, and keeps the teardown it returns so cleanup happens exactly once. `map` returns a new Observable that subscribes to the source and forwards transformed values."

## Common mistakes
- Delivering values after `complete` or `unsubscribe`.
- Never calling the teardown (leaks timers and listeners).
- Running the subscribe function in the constructor (not lazy).
- Calling the teardown twice.
- Not catching a throw inside `subscribeFn`.

## Common follow-up questions
- Cold versus hot observables, and `share`.
- Implement `filter`, `take`, `fromEvent` and `interval`.
- How does RxJS `switchMap` cancel the previous inner subscription?
