# Valid parentheses

Write `isValid(s)` for a string made of the brackets `()`, `[]` and `{}`.
Return `true` if every opening bracket is closed by the **same type** and in the **correct order**. Any other character is ignored.

## Constraints
- An empty string is valid.
- Every closing bracket needs a matching earlier opening bracket.
- Nothing may stay open at the end.

## Examples
| Input | Output |
|---|---|
| `"()"` | `true` |
| `"()[]{}"` | `true` |
| `"{[]}"` | `true` |
| `"(]"` | `false` |
| `"([)]"` | `false` |
| `"("` | `false` |
| `")"` | `false` |
| `""` | `true` |

## Expected complexity
O(n) time, O(n) space (stack).
