# once

Write `once(fn)` that returns a new function. The new function calls `fn` **only the first time**. Every later call returns the **same result** as the first call and does not run `fn` again.

## Requirements
- Forward all arguments and `this` to `fn` on the first call.
- Later calls ignore their arguments and return the first result.
- It must work when the first result is `undefined`, `0`, `null` or `false` (do not use the result itself as the "already called" check).

## Examples

| Code | Result |
|---|---|
| `const init = once(() => { count++; return 42; }); init(); init();` | both return `42`, `count` is `1` |
| `once((a, b) => a + b)(2, 3)` | `5` |
| `once(() => undefined)` called twice | `fn` still runs only once |
| `obj.m = once(function () { return this.name; })` | uses `obj` as `this` |
