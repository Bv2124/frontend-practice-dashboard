# Binary search

Write `binarySearch(sortedArray, target)` that returns the **index** of `target` in an array sorted in **ascending** order, or `-1` if it is not there.

## Requirements

1. Do not scan the whole array: use the sorted order to halve the search range each step.
2. Return `-1` when the array is empty or the target is missing.
3. If the value appears more than once, returning **any** matching index is accepted here (the next exercise asks for the first one).
4. Do not mutate the input.
5. Expected complexity: **O(log n) time, O(1) space** (iterative).

## Examples

| Call | Result |
|---|---|
| `binarySearch([1, 3, 5, 7, 9], 7)` | `3` |
| `binarySearch([1, 3, 5, 7, 9], 1)` | `0` |
| `binarySearch([1, 3, 5, 7, 9], 9)` | `4` |
| `binarySearch([1, 3, 5, 7, 9], 4)` | `-1` |
| `binarySearch([], 5)` | `-1` |
| `binarySearch([-10, -3, 0, 4], -3)` | `1` |

Edit `index.js`. The bottom of the file prints labelled results.
