# Rotate array by k

Write `rotate(nums, k)` that rotates the array to the **right** by `k` steps **in place**. Return the same array.

## Constraints
- `k` is an integer `>= 0` and may be larger than `nums.length`.
- The array may be empty or have one element.
- Modify the given array; use O(1) extra space for the best solution.

## Examples
| nums | k | Result |
|---|---|---|
| `[1, 2, 3, 4, 5, 6, 7]` | `3` | `[5, 6, 7, 1, 2, 3, 4]` |
| `[-1, -100, 3, 99]` | `2` | `[3, 99, -1, -100]` |
| `[1, 2, 3]` | `4` | `[3, 1, 2]` |
| `[1, 2]` | `0` | `[1, 2]` |
| `[1]` | `5` | `[1]` |
| `[]` | `3` | `[]` |

## Expected complexity
O(n) time, O(1) extra space.
