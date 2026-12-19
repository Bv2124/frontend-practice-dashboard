# Missing number

Write `missingNumber(nums)`. The array contains `n` **distinct** numbers taken from the range `0..n` (inclusive). One number of that range is missing. Return it.

## Constraints
- All values are distinct integers in `0..n` where `n = nums.length`.
- The array is not sorted.
- Use O(1) extra space if you can.

## Examples
| nums | Output |
|---|---|
| `[3, 0, 1]` | `2` |
| `[0, 1]` | `2` |
| `[9, 6, 4, 2, 3, 5, 7, 0, 1]` | `8` |
| `[0]` | `1` |
| `[1]` | `0` |
| `[]` | `0` |

## Expected complexity
O(n) time, O(1) space.
