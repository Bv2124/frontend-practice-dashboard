# compose and pipe

Implement two function combinators:

* `pipe(...fns)`: runs the functions **left to right**.
* `compose(...fns)`: runs the functions **right to left** (like maths `f(g(h(x)))`).

Both return a **new function**. The function that runs first may take any number of arguments; every following function receives the previous result.

## Requirements

1. `pipe(f, g, h)(x)` equals `h(g(f(x)))`.
2. `compose(f, g, h)(x)` equals `f(g(h(x)))`.
3. The first function to run can take several arguments: `pipe(add, double)(2, 3)` is `10`.
4. With no functions, the result is the **identity** function: `pipe()(5)` is `5`.
5. Throw a `TypeError` when any argument is not a function (check when composing, not when calling).
6. The input functions must not be modified.

## Examples

```js
const add1 = (x) => x + 1;
const double = (x) => x * 2;
const square = (x) => x * x;
```

| Call | Result |
|---|---|
| `pipe(add1, double, square)(2)` | `36` |
| `compose(add1, double, square)(2)` | `9` |
| `pipe((a, b) => a + b, double)(2, 3)` | `10` |
| `pipe()(5)` | `5` |
| `pipe(add1, "x")` | throws `TypeError` |

Edit `index.js`. The demo at the bottom prints labelled results.
