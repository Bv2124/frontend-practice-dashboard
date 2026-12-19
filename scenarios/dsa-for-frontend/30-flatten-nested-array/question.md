# Flatten nested array

Turn an array that contains other arrays (at any depth) into a single flat array. Do not use the built in `Array.prototype.flat`.

## Requirements

1. `flatten(arr, depth = Infinity)` returns a new flat array. Only flatten arrays, keep objects, strings, `null` and `undefined` as they are.
2. `depth` limits how many levels are flattened (`depth = 1` flattens one level).
3. Empty arrays disappear: `[1, [], 2]` becomes `[1, 2]`.
4. Do not mutate the input array.
5. Also write `flattenIterative(arr)` that flattens fully **without recursion** (explicit stack) so it survives very deep nesting.
6. Expected complexity: **O(n) time** where n is the total number of items, O(d) extra space for nesting depth d.

## Examples

| Call | Result |
|---|---|
| `flatten([1, [2, [3, [4]]]])` | `[1, 2, 3, 4]` |
| `flatten([1, [2, [3, [4]]]], 1)` | `[1, 2, [3, [4]]]` |
| `flatten([])` | `[]` |
| `flatten([[], [[]]])` | `[]` |
| `flatten([1, null, [undefined, "a"]])` | `[1, null, undefined, "a"]` |
| `flatten([{ a: 1 }, [{ b: 2 }]])` | `[{ a: 1 }, { b: 2 }]` |

Edit `index.js`. The bottom of the file prints labelled results.
