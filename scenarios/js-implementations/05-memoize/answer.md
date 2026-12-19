# memoize

**Memoization caches the result of a function for each set of arguments.** The same input never has to be computed twice.

## Analogy
A **cheat sheet** next to an exam: the first time you solve a problem you write the answer down, the next time you just read it.

## Key points
- Cache = `Map` in a closure. Key = built from the arguments.
- `JSON.stringify(args)` is a quick default, but it breaks for functions, `undefined`, circular objects, and treats `{a:1,b:2}` and `{b:2,a:1}` as different. A custom `resolver` solves it.
- Use `cache.has(key)` to support cached falsy results (`0`, `undefined`, `false`).
- Do not cache failures. Let the error pass through.
- Only memoize **pure** functions (same input, same output, no side effects).
- Memory grows forever. Real caches use LRU, TTL, a size limit or `WeakMap` (keys must be objects).
- A recursive function must call the MEMOIZED version to get the speed up (fibonacci).

## What to say in the interview
"I keep a Map in the closure. I build a key from the arguments, return the cached value when the key exists, otherwise call the function, store the result and return it. I check with `has` so falsy results are cached, I never cache errors, and I let callers pass a resolver for a better key. I also mention memory growth and when memoization is unsafe, for example with impure functions."

## Common mistakes
- `if (cache[key])` (fails for `0`, `''`, `false`).
- Memoizing impure functions (dates, random, network).
- Calling the original recursive function inside itself, so nothing is cached.
- Forgetting `this`.
- Unbounded cache in a long running app.

## Common follow-up questions
- How would you bound the cache size?
- Async functions and rejected promises?
- `useMemo` / `React.memo` vs memoize?
