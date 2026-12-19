# Promise.all vs allSettled vs race vs any

**The four combinators differ in when they settle: `all` needs everyone to succeed, `allSettled` waits for everyone, `race` takes the first to settle, `any` takes the first to succeed.**

## Analogy
A group chat of friends. `all` = we leave only if **everybody says yes** (one no cancels). `allSettled` = **everybody answers**, yes or no. `race` = **first reply** decides. `any` = **first yes** decides.

## Output
```
1. all: slow,fast,3
2. all rejects: bad
3. allSettled: fulfilled:fine | rejected:nope
4. race value: fast
5. race rejects: failed first
6. any: winner
7. AggregateError f1,f2
```

## Key points
- `Promise.all`: resolves with an array in INPUT order; rejects at the first rejection (others keep running).
- `Promise.allSettled`: never rejects; gives `{status, value | reason}` for every promise.
- `Promise.race`: settles like the first promise to settle, success or failure.
- `Promise.any`: resolves with the first fulfilled value; if all reject, it rejects with an `AggregateError` containing all reasons.
- Plain values in the array are treated as already resolved promises.

## What to say in the interview
"I use `all` when I need every result and one failure should fail everything, `allSettled` when I want every outcome even with failures, `race` for timeouts, and `any` when I want the first success, for example from several mirrors."

## Common mistakes
- Thinking `all` returns results in completion order. It keeps input order.
- Using `race` when you want the first success (it also takes the first failure).
- Forgetting that `all` does not cancel the other promises after a rejection.

## Common follow-up questions
- How would you build a timeout with `Promise.race`?
- Implement `Promise.all` yourself.
- What happens to the slower promises after `race` settles?
