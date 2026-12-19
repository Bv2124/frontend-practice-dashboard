# finally return override

**`finally` always runs, and a `return` or `throw` inside it overrides whatever `try` or `catch` was about to return or throw.** A swallowed error is the typical result.

## Analogy
`finally` is the **cleaner who always comes in after the meeting**. If you were handing over a report (`return`) on the way out, the cleaner can only tidy up. But if the cleaner shouts a different answer first (`return` in `finally`), that answer is the one that leaves the room.

## Output
```
1. finally runs
2. try
3. finally
4. swallowed
5. 1
6. { n: 2 }
7. finally for i = 0
7. finally for i = 1
7. finally for i = 2
8. from finally
9. finally wins
10. value
11. finally threw
```

## Key points
- `try { return "try" } finally { log }`: the log prints first, then the function returns `"try"`.
- `return` in `finally` wins over the `try` return.
- `return` in `finally` also wins over a **thrown error**: the error disappears silently.
- `return x` evaluates `x` first. Changing a primitive in `finally` does not change what is returned; changing a property of a returned object does.
- `finally` also runs when `continue` or `break` leaves the `try` block in a loop.
- A `throw` in `finally` replaces the earlier return or error.
- Promise `.finally(fn)` ignores the return value of `fn` (it keeps the original value), but a throw inside it rejects the chain.

## What to say in the interview
"`finally` runs no matter how the block exits, and a `return` or `throw` inside it replaces the earlier outcome, even an error. So I keep `finally` for cleanup only and never return from it."

## Common mistakes
- Returning inside `finally` and silently swallowing exceptions.
- Expecting a change to a primitive variable in `finally` to change the returned value.
- Expecting Promise `.finally(() => value)` to change the resolved value.

## Common follow-up questions
- When is `try/finally` without `catch` useful?
- How does `async/await` interact with `finally`?
