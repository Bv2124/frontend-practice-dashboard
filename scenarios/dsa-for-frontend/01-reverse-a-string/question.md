# Reverse a string

Write `reverseString(str)` that returns a **new string** with the characters in reverse order.

## Constraints
- `str` is a string (it can be empty).
- Do not use `String.prototype.reverse` (it does not exist) and do not mutate anything global.
- Emoji and other characters outside the basic plane must stay intact (do not split them in half).

## Examples
| Input | Output |
|---|---|
| `"hello"` | `"olleh"` |
| `"abc def"` | `"fed cba"` |
| `""` | `""` |
| `"a"` | `"a"` |
| `"a😀b"` | `"b😀a"` |

## Expected complexity
O(n) time, O(n) extra space (strings are immutable, so a copy is needed).
