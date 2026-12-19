# Second largest number

Write `secondLargest(nums)` that returns the **second largest distinct value** in an array of numbers.
If there are fewer than two distinct values, return `null`.

## Constraints
- `nums` may be empty and may contain negatives and duplicates.
- Do not mutate the input array.
- Aim for a single pass (no sorting).

## Examples
| Input | Output |
|---|---|
| `[3, 1, 4, 2]` | `3` |
| `[5, 5, 4]` | `4` |
| `[10, 9, 10, 8]` | `9` |
| `[-1, -5, -3]` | `-3` |
| `[5, 5, 5]` | `null` |
| `[7]` and `[]` | `null` |

## Expected complexity
O(n) time, O(1) space.
