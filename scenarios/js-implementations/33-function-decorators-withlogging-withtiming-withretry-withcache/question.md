# Function decorators: withLogging, withTiming, withRetry, withCache

In Python you write `@cache` above a function. JavaScript has no standard function decorator syntax yet, but the **same idea** works with plain higher order functions:

```js
const fastAdd = withCache(add);     // Python:  @withCache  def add(...)
```

A **decorator** takes a function and returns a new function with extra behaviour, without changing the original.

Implement these four decorators and a `compose` helper.

| Decorator | Behaviour |
|---|---|
| `withLogging(fn, { logger = console.log, name = fn.name })` | Logs `name(args) -> result` after a call, or `name(args) threw message` on error. Returns the original result (or rethrows). Works for sync and async functions. |
| `withTiming(fn, { logger = console.log, now = () => performance.now() })` | Measures how long the call took and logs `name took N ms`. Returns the original result. Works for sync and async. |
| `withRetry(fn, { retries = 2 })` | Returns an **async** function. If `fn` throws or rejects, call it again, up to `retries` extra times. Rethrows the last error. |
| `withCache(fn, { key = JSON.stringify })` | Remembers results by key (the arguments). Same arguments: `fn` is not called again. For async functions a failed promise must not stay cached. |
| `compose(...decorators)(fn)` | Applies decorators right to left: `compose(a, b)(fn)` is `a(b(fn))`. |

## Requirements
- Preserve `this` and all arguments.
- Decorators must not change the original function.
- Capture logs in the checks through the injected `logger`.

## Examples

| Code | Result |
|---|---|
| `withCache(slowAdd)(1, 2)` twice | `slowAdd` runs once |
| `withRetry(flaky, { retries: 2 })` where `flaky` fails twice | resolves on the third call |
| `withLogging(add, { logger })(2, 3)` | `5`, logger receives `add(2,3) -> 5` |
| `compose(withLogging, withCache)(fn)` | logging wraps caching |
