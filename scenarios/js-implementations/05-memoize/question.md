# memoize

Implement `memoize(fn, resolver)`. It returns a version of `fn` that **remembers results**: calling it again with the same arguments returns the cached result without running `fn`.

## Requirements

1. `memoize(fn, resolver?)` returns a function with the same behaviour as `fn`, but cached.
2. The cache key defaults to `JSON.stringify(args)` (all arguments, in order).
3. If a `resolver` is given, the key is `resolver(...args)`.
4. `fn` receives the same `this` and arguments.
5. A result of `undefined` (or `null`, `0`, `false`) must be cached as well.
6. If `fn` throws, nothing is cached and the error is thrown to the caller.
7. Expose `memoized.cache` (a `Map`) and `memoized.clear()` to empty it.

## Examples

```js
let runs = 0;
const square = memoize((n) => { runs++; return n * n; });
```

| Call | Result | `runs` |
|---|---|---|
| `square(4)` | `16` | 1 |
| `square(4)` | `16` (from cache) | 1 |
| `square(5)` | `25` | 2 |
| `square.clear(); square(4)` | `16` | 3 |

A memoized recursive `fib(40)` must finish instantly (about 41 real runs).

Edit `index.js`. The demo at the bottom prints labelled results.
