# Promise error handling (then / catch / finally)

**A rejection skips every `.then` until a `.catch` handles it, and a `.catch` that returns a value turns the chain back into a success.**
`.finally` runs either way, receives no argument, and passes the previous result through unless it throws.

## Analogy
A rejection is a **ball rolling down a gutter**: it skips every pin (`then`) until a `catch` stops it. `finally` is the **cleanup crew**: it always comes, never changes the result, unless it causes a new accident.

## Output
```
2. caught: boom
3. then after catch: recovered
4. finally runs
5. value after finally: recovered
6. rejected by finally: from finally
7. catch gets: in then
8. executor error: executor
9. value: undefined
```

## Key points
- A rejected promise skips `.then(onFulfilled)` handlers and goes to the first `.catch` (or second argument of `.then`).
- After `.catch` returns a value, the chain is fulfilled with that value (`undefined` if nothing is returned).
- `.finally(fn)` gets no argument, and its return value is ignored. If `fn` throws, the chain rejects with that error.
- `.then(ok, bad)`: `bad` does NOT handle errors thrown inside `ok`. Use a later `.catch` for that.
- A throw inside the `new Promise` executor becomes a rejection.

## What to say in the interview
"Errors travel down the chain until a catch handles them. After the catch the chain continues normally with whatever the catch returned. Finally is for cleanup: it passes the value or error through unchanged, unless it throws itself."

## Common mistakes
- Forgetting to return a value in `.catch` and getting `undefined` downstream.
- Using the two-argument `.then(ok, bad)` and expecting `bad` to catch errors from `ok`.
- Returning something from `.finally` expecting it to replace the value.

## Common follow-up questions
- What is the difference between `.then(a, b)` and `.then(a).catch(b)`?
- How does `try / catch` with `await` map onto `.catch`?
- What happens to a rejection that nobody handles in Node?
