# String compression

Implement basic run length encoding. `compress("aabcccccaaa")` becomes `"a2b1c5a3"`: each run of the same character is replaced by the character and the number of repeats.

## Requirements

1. `compress(str)` returns the compressed string.
2. Always write the count, even when it is 1 (`b1`).
3. If the compressed string is **not shorter** than the original, return the **original** string.
4. Runs can be longer than 9: `"a"` repeated 12 times becomes `"a12"`.
5. Case matters: `"aA"` has two different runs.
6. Expected complexity: **O(n) time, O(n) space**.

## Examples

| Call | Result | Why |
|---|---|---|
| `compress("aabcccccaaa")` | `"a2b1c5a3"` | shorter (8 < 11) |
| `compress("abc")` | `"abc"` | `a1b1c1` is longer |
| `compress("aabb")` | `"aabb"` | `a2b2` has the same length |
| `compress("aaa")` | `"a3"` | shorter |
| `compress("")` | `""` | nothing to do |
| `compress("a")` | `"a"` | `a1` is longer |

Edit `index.js`. The bottom of the file prints labelled results.
