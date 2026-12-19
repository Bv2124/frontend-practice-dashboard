# Palindrome

Write `isPalindrome(str)` that returns `true` if the string reads the same forwards and backwards.
Only **letters and digits** count, and the comparison is **case-insensitive**. Everything else (spaces, commas, quotes) is ignored.

## Constraints
- `str` is a string, possibly empty.
- An empty string (or a string with no letters or digits) counts as a palindrome.

## Examples
| Input | Output |
|---|---|
| `"A man, a plan, a canal: Panama"` | `true` |
| `"race a car"` | `false` |
| `""` | `true` |
| `" "` | `true` |
| `"0P"` | `false` |

## Expected complexity
O(n) time, O(1) extra space with two pointers (O(n) if you build a cleaned copy).
