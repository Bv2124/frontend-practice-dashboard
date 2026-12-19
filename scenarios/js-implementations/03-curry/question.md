# curry

Implement `curry(fn)`. It turns a function that takes many arguments into a chain of functions that can take them **one or more at a time**.

## Requirements

1. `curry(fn)` returns a curried function. The arity is `fn.length`.
2. When the collected arguments reach `fn.length` (or more), call `fn` and return its result.
3. Otherwise return a new function that waits for more arguments.
4. You can pass arguments in any grouping: `c(1)(2)(3)`, `c(1, 2)(3)`, `c(1)(2, 3)`, `c(1, 2, 3)`.
5. Extra arguments beyond `fn.length` are passed to `fn` as well.
6. Partial results must be **reusable**: calling `const add1 = c(1)` twice must not share state.
7. Keep `this` when the curried function is called as a method, for example `obj.add(1, 2)`.

## Examples

```js
const add = (a, b, c) => a + b + c;
const c = curry(add);
```

| Call | Result |
|---|---|
| `c(1)(2)(3)` | `6` |
| `c(1, 2)(3)` | `6` |
| `c(1)(2, 3)` | `6` |
| `c(1, 2, 3)` | `6` |
| `const add1 = c(1); add1(2)(3)` then `add1(10)(20)` | `6` then `31` |
| `curry(() => "hi")()` | `"hi"` (zero arity runs at once) |

Edit `index.js`. The demo at the bottom prints labelled results.
