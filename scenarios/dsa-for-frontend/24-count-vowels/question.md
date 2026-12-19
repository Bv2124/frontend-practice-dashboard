# Count vowels

Write `countVowels(str)` that returns how many vowels (`a e i o u`) a string contains, ignoring case.

## Requirements

1. `countVowels(str)` returns a number. Upper and lower case both count.
2. Spaces, digits, punctuation and the letter `y` are **not** vowels.
3. An empty string returns `0`.
4. Also write `vowelBreakdown(str)` that returns an object with the count of each vowel that appears (lower case keys, only vowels that occur).
5. Expected complexity: **O(n) time, O(1) extra space**.

## Examples

| Call | Result |
|---|---|
| `countVowels("hello world")` | `3` |
| `countVowels("AEIOU")` | `5` |
| `countVowels("rhythm")` | `0` |
| `countVowels("")` | `0` |
| `vowelBreakdown("Education")` | `{ e: 1, u: 1, a: 1, i: 1, o: 1 }` |
| `vowelBreakdown("xyz")` | `{}` |

Edit `index.js`. The bottom of the file prints labelled results.
