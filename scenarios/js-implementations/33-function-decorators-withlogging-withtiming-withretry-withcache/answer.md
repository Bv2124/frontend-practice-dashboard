# Function decorators in JavaScript

**A decorator is a higher order function: it takes a function and returns a wrapped version that adds behaviour (logging, timing, retry, caching) while keeping the same call signature.** It is the JavaScript equivalent of a Python decorator.

## Analogy
Putting a **phone case with extras** on a phone: it still makes calls the same way, but now it also protects the screen, has a card slot and a stand. You can stack cases, and the phone underneath is unchanged.

## Python versus JavaScript
| Python | JavaScript |
|---|---|
| `@cache` above `def f` | `const f = withCache(function f() {})` |
| `@a` then `@b` (stacked) | `a(b(f))` or `compose(a, b)(f)` |
| `functools.wraps(f)` | copy `name` with `Object.defineProperty(wrapper, "name", ...)` |
| `*args, **kwargs` | `...args` |
| `@property`, `@staticmethod` | `get` and `static` keywords |

Python's `@decorator` is just syntax for `f = decorator(f)`. JavaScript has TC39 decorators for **classes and methods** (stage 3, needs a compiler such as TypeScript or Babel). For plain functions you simply call the wrapper yourself.

## Key points
- Wrapper pattern: `function (...args) { /* before */ const r = fn.apply(this, args); /* after */ return r; }`. Use `function`, not an arrow, to forward `this`.
- **Sync and async**: if the result is a promise, do the "after" work when it settles (`.then` / `.finally`), not immediately. Always return the SAME promise chain so callers still get the result or error.
- **withTiming**: use `performance.now()`. Inject `now` and `logger` so tests are deterministic.
- **withRetry** is async by nature (returns a promise). Optional delay or backoff goes between attempts.
- **withCache**: key from arguments (`JSON.stringify`). For async functions cache the **promise** (so concurrent calls share one request) and delete the entry on rejection, otherwise an error is cached forever.
- **Order matters**: `withCache(withRetry(fn))` caches the final outcome after retries. `withRetry(withCache(fn))` retries a cached rejection if you forgot to evict it.
- **Do not mutate** the original function. Return a new one.

## What to say in the interview
"A decorator is a function from function to function. I return a wrapper that forwards `this` and arguments, adds the extra behaviour before or after the call, and returns the original result. For async functions I hook into the promise instead of the return value. They compose: `compose(withLogging, withCache)(fn)`. It is the same idea as Python's `@decorator`, which is sugar for `f = decorator(f)`."

## Common mistakes
- Arrow function wrapper that loses `this`.
- Logging a promise object instead of waiting for its value.
- Caching a rejected promise forever.
- A cache key like `args.join()` that confuses `[1, "1"]` and `[1, 1]` (or objects).
- Retrying without rethrowing the last error, or retrying forever.
- Mutating the original function by monkey patching it.

## Common follow-up questions
- How would you keep `name` and `length` of the original on the wrapper?
- How do TC39 method decorators (`@log`) differ from these function wrappers?
- Add a TTL to `withCache`, or exponential backoff to `withRetry`.
