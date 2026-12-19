# Kadane max subarray

Write `maxSubarray(nums)` that returns the **largest sum** of a non-empty continuous subarray.
For an empty array return `0`.

## Constraints
- The subarray must contain at least one element (when the array is not empty).
- Values can be negative or zero.
- Aim for one pass.

## Examples
| nums | Output | Why |
|---|---|---|
| `[-2, 1, -3, 4, -1, 2, 1, -5, 4]` | `6` | `[4, -1, 2, 1]` |
| `[1]` | `1` | the only element |
| `[5, 4, -1, 7, 8]` | `23` | the whole array |
| `[-3, -1, -2]` | `-1` | best single element |
| `[]` | `0` | nothing to sum |

## Expected complexity
O(n) time, O(1) space.
