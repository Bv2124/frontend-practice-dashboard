# First non-repeating character

Write `firstUniqueChar(str)` that returns the **first character** that appears exactly once in `str`.
If there is no such character, return `null`.

## Constraints
- `str` is a string, possibly empty.
- The comparison is case-sensitive.
- Treat emoji as one character each (do not split surrogate pairs).

## Examples
| Input | Output |
|---|---|
| `"swiss"` | `"w"` |
| `"leetcode"` | `"l"` |
| `"loveleetcode"` | `"v"` |
| `"aabb"` | `null` |
| `""` | `null` |

## Expected complexity
O(n) time, O(k) space (k = distinct characters).
