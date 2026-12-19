# Sort 0s, 1s and 2s

You get an array that contains **only** the numbers `0`, `1` and `2`. Sort it **in place** so all the 0s come first, then the 1s, then the 2s. This is also known as the **Dutch national flag problem**.

## Requirements

1. `sortZeroOneTwo(arr)` rearranges `arr` in place and also returns the same array.
2. Do **not** use `arr.sort()` and do not build a second result array.
3. Do it in a **single pass**: O(n) time, O(1) extra space.
4. An empty array or a one element array stays as it is.
5. Also write `isSortedZeroOneTwo(arr)` that returns `true` when the array is in non decreasing order (used to check your work).

## Examples

| Input | Output |
|---|---|
| `[2, 0, 2, 1, 1, 0]` | `[0, 0, 1, 1, 2, 2]` |
| `[0, 1, 2]` | `[0, 1, 2]` |
| `[2, 2, 1, 1, 0, 0]` | `[0, 0, 1, 1, 2, 2]` |
| `[1, 1, 1]` | `[1, 1, 1]` |
| `[2]` | `[2]` |
| `[]` | `[]` |

Edit `index.js`. The bottom of the file prints labelled results.
