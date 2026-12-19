# Two Sum

Write `twoSum(nums, target)` that returns the **indices** `[i, j]` (with `i < j`) of two different elements whose values add up to `target`.
If no pair exists, return an empty array `[]`.

## Constraints
- You may not use the same element twice (the same index).
- `nums` may be empty, contain negatives and duplicates.
- If several pairs exist, return the first one found when scanning from left to right (the pair with the smallest second index).

## Examples
| nums | target | Output |
|---|---|---|
| `[2, 7, 11, 15]` | `9` | `[0, 1]` |
| `[3, 2, 4]` | `6` | `[1, 2]` |
| `[3, 3]` | `6` | `[0, 1]` |
| `[-3, 4, 3, 90]` | `0` | `[0, 2]` |
| `[3]` | `6` | `[]` |
| `[1, 2, 3]` | `7` | `[]` |

## Expected complexity
O(n) time, O(n) space (hash map).
