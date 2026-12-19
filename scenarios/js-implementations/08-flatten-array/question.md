# flatten array

Implement two functions that flatten nested arrays.

1. `flatten(arr, depth = 1)`: like `Array.prototype.flat(depth)`. Do not use `.flat()`.
2. `flattenDeep(arr)`: flattens **all** levels without recursion (use your own stack), so it works for 50 000 levels of nesting.

## Requirements

1. Return a **new** array. Do not change the input.
2. `depth` says how many levels to open. `Infinity` flattens everything.
3. `depth` of `0` returns a shallow copy.
4. Only real arrays are flattened (use `Array.isArray`). Strings, objects and `null` stay as items.
5. Empty holes in sparse arrays are removed in `flatten`, like the native `flat`.
6. Order of items is kept.

## Examples

| Call | Result |
|---|---|
| `flatten([1, [2, [3, [4]]]])` | `[1, 2, [3, [4]]]` |
| `flatten([1, [2, [3, [4]]]], 2)` | `[1, 2, 3, [4]]` |
| `flatten([1, [2, [3, [4]]]], Infinity)` | `[1, 2, 3, 4]` |
| `flatten([1, [2]], 0)` | `[1, [2]]` (a copy) |
| `flatten([1, , 3])` | `[1, 3]` |
| `flattenDeep([1, [2, [3, [4, [5]]]]])` | `[1, 2, 3, 4, 5]` |

Edit `index.js`. The demo at the bottom prints labelled results.
