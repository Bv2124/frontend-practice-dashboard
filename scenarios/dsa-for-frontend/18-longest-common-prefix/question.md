# Longest common prefix

Write `longestCommonPrefix(strs)` that returns the longest string that is a prefix of **every** string in the array.
If there is no common prefix, return an empty string `""`.

## Constraints
- `strs` may be empty (return `""`).
- Strings can be empty.
- Comparison is case-sensitive.

## Examples
| strs | Output |
|---|---|
| `["flower", "flow", "flight"]` | `"fl"` |
| `["dog", "racecar", "car"]` | `""` |
| `["interview", "internet", "interval"]` | `"inter"` |
| `["ab", "a"]` | `"a"` |
| `["abc", "abc"]` | `"abc"` |
| `["", "b"]` | `""` |
| `[]` | `""` |

## Expected complexity
O(S) time where S is the total number of characters, O(1) extra space.
