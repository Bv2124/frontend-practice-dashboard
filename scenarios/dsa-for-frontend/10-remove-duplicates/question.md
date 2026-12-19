# Remove duplicates

Implement two helpers:

1. `removeDuplicates(arr)` returns a **new array** with duplicates removed, keeping the **first** occurrence of each value and the original order.
2. `removeDuplicatesSorted(nums)` works on a **sorted** array **in place**: after the call the first `k` elements are the unique values in order. Return `k`.

## Constraints
- `removeDuplicates` must not mutate its input.
- Values are compared with strict equality (`1` and `"1"` are different). `NaN` counts as equal to `NaN`.
- Empty arrays are valid.

## Examples
| Call | Result |
|---|---|
| `removeDuplicates([1, 2, 2, 3, 1])` | `[1, 2, 3]` |
| `removeDuplicates([1, "1", 1])` | `[1, "1"]` |
| `removeDuplicates([])` | `[]` |
| `removeDuplicatesSorted([0, 0, 1, 1, 1, 2, 2, 3])` | returns `4`, array starts with `[0, 1, 2, 3]` |
| `removeDuplicatesSorted([1, 1])` | returns `1` |

## Expected complexity
`removeDuplicates`: O(n) time, O(n) space. `removeDuplicatesSorted`: O(n) time, O(1) space.
