# map / filter / reduce polyfills

Add `myMap`, `myFilter` and `myReduce` to `Array.prototype`. Do not use the native `map`, `filter`, `reduce` or `forEach` inside.

## Requirements

1. `arr.myMap(callback, thisArg)` returns a new array with `callback(value, index, array)` for each element.
2. `arr.myFilter(callback, thisArg)` returns a new array with the elements for which the callback returns a truthy value.
3. `arr.myReduce(callback, initialValue)` calls `callback(accumulator, value, index, array)`.
   * With an initial value, start from it (even if it is `undefined`).
   * Without one, the first existing element is the start and the loop continues from the next element.
   * Empty array and no initial value: throw a `TypeError`.
4. `thisArg` is the `this` of the callback (`myMap` and `myFilter`).
5. **Sparse arrays**: holes are skipped (callback not called). `myMap` keeps the holes in the result.
6. A callback that is not a function throws a `TypeError` (before looping).
7. The input array is not modified, and the loop uses the **original length** (items pushed during the loop are not visited).

## Examples

| Call | Result |
|---|---|
| `[1, 2, 3].myMap((n) => n * 2)` | `[2, 4, 6]` |
| `[1, 2, 3, 4].myFilter((n) => n % 2 === 0)` | `[2, 4]` |
| `[1, 2, 3].myReduce((sum, n) => sum + n, 0)` | `6` |
| `[1, 2, 3].myReduce((sum, n) => sum + n)` | `6` |
| `[].myReduce((a, b) => a + b)` | throws `TypeError` |
| `[].myReduce((a, b) => a + b, 10)` | `10` |

Edit `index.js`. The demo at the bottom prints labelled results.
