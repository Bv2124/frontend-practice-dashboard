# Error thrown inside .then

**An error thrown inside a `.then` callback does not crash the program: it rejects the next promise in the chain.** The chain skips success handlers until a `.catch` handles the error, and then continues normally.

## Analogy
A **relay race**: when a runner trips (throws), the baton is passed down the track as "failed" and every runner who only knows how to continue a good race is skipped, until the medic (`.catch`) takes it. After the medic returns the baton normally, the race goes on.

## Output
```
1. sync start
2. first then got start
3. caught: boom
4. next then got recovered
5. finally
6. rethrown after first
7. outer catch: from fulfilled handler
8. executor error
9. all done
```

## Key points
- `throw` in `.then` is the same as returning `Promise.reject(error)`.
- The next `.then(onFulfilled)` is skipped. That is why `"never printed"` does not appear.
- `.catch(fn)` is `.then(undefined, fn)`. If `fn` returns a value, the next `.then` receives it as a success.
- Throwing again inside `.catch` keeps the chain rejected.
- `.then(ok, fail)`: `fail` handles errors from BEFORE this `.then`, not errors thrown by `ok`. Put a `.catch` after it instead.
- `new Promise(executor)` also turns a synchronous throw in the executor into a rejection.
- `finally` runs in both cases and passes the value (or error) through.
- Promise callbacks run as microtasks, so `1. sync start` always prints first.
- Always end a chain with a `.catch`, or you get an unhandled rejection (which crashes Node).

## What to say in the interview
"A throw in a `.then` rejects the promise returned by that `.then`, so success handlers are skipped until a `.catch`. If the catch returns a value the chain recovers. The two-argument `then` does not catch errors from its own success handler."

## Common mistakes
- Forgetting a final `.catch` (unhandled rejection).
- Expecting `.then(ok, fail)` to catch errors thrown in `ok`.
- Forgetting to `return` a promise inside a `.then`, so errors in it are lost.

## Common follow-up questions
- How would you retry a failed step?
- What does `Promise.allSettled` do differently from `Promise.all` for errors?
