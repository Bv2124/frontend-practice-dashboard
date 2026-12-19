# deepEqual

Implement `deepEqual(a, b)`. It returns `true` when two values have the **same structure and content**, even if they are different objects.

## Requirements

1. Primitives are compared by value. `NaN` equals `NaN`.
2. Arrays: same length and equal items in the same order.
3. Plain objects: same own enumerable keys (order does not matter) and equal values. Missing key is not the same as a key with value `undefined`.
4. `Date` compared by time, `RegExp` by `source` and `flags`.
5. `Map` (same size, same keys, equal values) and `Set` (same size, every member has an equal member in the other set; order does not matter).
6. An array is never equal to an object with the same keys. Objects with different prototypes are not equal.
7. **Circular references** must not cause an infinite loop.

## Examples

| `deepEqual(a, b)` | Result |
|---|---|
| `({ x: 1, y: [1, 2] }, { y: [1, 2], x: 1 })` | `true` |
| `([1, 2, 3], [1, 2])` | `false` |
| `({ a: undefined }, {})` | `false` |
| `(NaN, NaN)` | `true` |
| `(new Date(5), new Date(5))` | `true` |
| `([], {})` | `false` |
| two objects that each contain themselves, same shape | `true` |

Edit `index.js`. The demo at the bottom prints labelled results.
