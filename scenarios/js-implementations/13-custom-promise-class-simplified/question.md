# Custom Promise class (simplified)

Build a `MyPromise` class that behaves like the native `Promise` for the common cases. Do **not** use the native `Promise` inside the class. You may use `queueMicrotask` to run handlers asynchronously.

## Requirements

1. `new MyPromise(executor)` calls `executor(resolve, reject)` immediately. If the executor throws, the promise rejects with that error.
2. A promise settles **once**: the first `resolve` or `reject` wins, later calls are ignored.
3. `then(onFulfilled, onRejected)` returns a **new** `MyPromise`.
   * Handlers run **asynchronously** (microtask), even if the promise is already settled.
   * The return value of a handler fulfils the new promise. A thrown error rejects it.
   * If the handler returns a promise or a thenable, the new promise follows it.
   * If a handler is missing (not a function), the value or error is passed on.
4. Several `then` calls on the same promise run in the order they were added.
5. `catch(onRejected)` is `then(undefined, onRejected)`.
6. `finally(onFinally)` runs a callback without changing the outcome (unless the callback throws or returns a rejected promise).
7. `MyPromise.resolve(value)` and `MyPromise.reject(reason)`.
8. Resolving a promise with itself rejects it with a `TypeError`.

## Examples

```js
new MyPromise((resolve) => setTimeout(() => resolve(2), 10))
  .then((n) => n * 10)
  .then((n) => console.log(n)); // 20

MyPromise.reject(new Error("x"))
  .then(() => "skipped")
  .catch((e) => e.message)       // "x"
  .finally(() => console.log("cleanup"));
```

| Code | Output order |
|---|---|
| `MyPromise.resolve(1).then(() => log("then")); log("sync")` | `sync`, `then` |

Edit `index.js`. The demo at the bottom prints labelled results.
