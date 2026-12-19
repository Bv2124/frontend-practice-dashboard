# Promise chain order

**Each `.then` callback becomes a microtask only when the previous promise settles, so two chains take turns, one step each.**
Returning a promise from a `.then` costs extra ticks.

## Analogy
Two checkout lines, one cashier. The cashier serves **one customer from each line in turn**. Someone who needs a manager's approval (returning a promise) falls behind a few turns.

## Output
```
6. sync end of part 1
1. A1
4. B1
2. A2
5. B2
3. A3
--- part 2: returning a promise is slower ---
7. p1 a
9. p2 a
10. p2 b
11. p2 c
8. p1 b
12. p2 d
--- part 3: non-function argument ---
13. value is still 1
```

## Key points
- Chain A and chain B each advance one `.then` per microtask round, so their logs interleave: A1, B1, A2, B2, A3.
- `.then(fn)` returns a new promise that settles after `fn` runs, which schedules the next `.then`.
- Returning a promise from a `.then` callback makes the outer promise wait for it, costing about 2 extra microtask ticks, so other chains overtake it.
- Passing a non-function (`.then(2)`) is ignored and the previous value passes through.
- Executors and sync code always run before the first `.then`.

## What to say in the interview
"Each then handler is queued only when its parent promise settles, so independent chains interleave one step at a time. If a handler returns a promise, the outer promise needs extra ticks to adopt it, so it finishes later than chains that returned plain values."

## Common mistakes
- Thinking one chain runs to completion before the other starts.
- Assuming `return promise` and `return value` take the same number of ticks.
- Passing a value instead of a function to `.then` and expecting it to replace the result.

## Common follow-up questions
- How many extra ticks does `return Promise.resolve()` cost, and why (thenable jobs)?
- What does `await promise` cost in ticks compared with `.then`?
- How would you run the chains strictly one after another?
