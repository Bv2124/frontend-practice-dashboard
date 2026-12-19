# Merge two sorted arrays

Write `mergeSorted(a, b)` that takes two arrays of numbers, each sorted in ascending order, and returns a **new sorted array** with all elements of both.

## Constraints
- Do not mutate `a` or `b`.
- Either array can be empty. Duplicates are kept.
- Do not use `sort()`. Use the fact that the inputs are sorted.

## Examples
| a | b | Output |
|---|---|---|
| `[1, 3, 5]` | `[2, 4, 6]` | `[1, 2, 3, 4, 5, 6]` |
| `[1, 2, 3]` | `[4, 5]` | `[1, 2, 3, 4, 5]` |
| `[]` | `[1]` | `[1]` |
| `[1, 1]` | `[1]` | `[1, 1, 1]` |
| `[-5, -1]` | `[-3, 0]` | `[-5, -3, -1, 0]` |

## Expected complexity
O(n + m) time, O(n + m) space for the result.
