# Merge two unsorted arrays and sort

Write `mergeAndSort(a, b)` that takes two **unsorted** arrays of numbers and returns one new array with all elements of both, sorted in ascending **numeric** order.

## Constraints
- Do not mutate `a` or `b`.
- Either array can be empty. Duplicates are kept.
- Negative numbers and multi digit numbers must sort numerically.

## Examples
| a | b | Output |
|---|---|---|
| `[3, 1]` | `[2, 10]` | `[1, 2, 3, 10]` |
| `[10, 9]` | `[1]` | `[1, 9, 10]` |
| `[-1, 5]` | `[-10, 0]` | `[-10, -1, 0, 5]` |
| `[2, 2]` | `[2]` | `[2, 2, 2]` |
| `[]` | `[]` | `[]` |

## Expected complexity
O((n + m) log(n + m)) time, O(n + m) space.
