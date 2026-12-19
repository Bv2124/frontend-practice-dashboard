# Move zeros

Write `moveZeroes(nums)` that moves every `0` to the **end** of the array **in place**, keeping the relative order of the non-zero elements.
Return the same array (so it is easy to print), do not create a new one.

## Constraints
- Modify the array you were given (the returned value must be the same reference).
- The order of non-zero elements must not change.
- The array can be empty.

## Examples
| Input | After the call |
|---|---|
| `[0, 1, 0, 3, 12]` | `[1, 3, 12, 0, 0]` |
| `[0]` | `[0]` |
| `[1, 2]` | `[1, 2]` |
| `[0, 0, 1]` | `[1, 0, 0]` |
| `[-1, 0, -2]` | `[-1, -2, 0]` |
| `[]` | `[]` |

## Expected complexity
O(n) time, O(1) extra space.
