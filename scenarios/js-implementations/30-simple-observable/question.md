# Simple observable

Implement a minimal `Observable` (like RxJS, but tiny).

```js
const source = new Observable((observer) => {
  observer.next(1);
  observer.next(2);
  observer.complete();
  return () => console.log("teardown");   // optional cleanup
});

source.subscribe({ next: console.log, complete: () => console.log("done") });
```

## Requirements
- `new Observable(subscribeFn)`: `subscribeFn(observer)` runs **only when someone subscribes** (lazy). Each subscriber gets its own run.
- `subscribe(observerOrFn)` accepts a function (the `next` handler) or an object `{ next, error, complete }` (all optional). It returns `{ unsubscribe }`.
- After `complete()`, `error()` or `unsubscribe()` no more values are delivered, and the teardown returned by `subscribeFn` runs exactly **once**.
- If `subscribeFn` throws, send the error to `observer.error`.
- `map(fn)` returns a new Observable of transformed values.

## Examples

| Code | Result |
|---|---|
| `new Observable(o => { o.next(1); o.next(2); o.complete(); }).subscribe(log)` | logs `1`, `2` |
| `source.map(x => x * 10)` | emits `10`, `20` |
| `o.next(1); o.complete(); o.next(2)` | `2` is ignored |
| `const s = obs.subscribe(fn); s.unsubscribe()` | teardown runs once, no more values |
