# Character frequency

Count how many times each character appears in a string.

## Requirements

1. `charFrequency(str)` returns a plain object that maps each character to its count. It is case sensitive and counts every character, including spaces and punctuation.
2. An empty string returns `{}`.
3. An emoji or any character made of two UTF-16 code units counts as **one** character.
4. `mostFrequentChar(str)` returns the character with the highest count. If several tie, return the one that appeared **first** in the string. For an empty string return `null`.
5. Expected complexity: **O(n) time, O(k) space** where k is the number of distinct characters.

## Examples

| Call | Result |
|---|---|
| `charFrequency("hello")` | `{ h: 1, e: 1, l: 2, o: 1 }` |
| `charFrequency("aAa")` | `{ a: 2, A: 1 }` |
| `charFrequency("a b a")` | `{ a: 2, " ": 2, b: 1 }` |
| `charFrequency("")` | `{}` |
| `mostFrequentChar("hello")` | `"l"` |
| `mostFrequentChar("abab")` | `"a"` (tie, first seen wins) |
| `mostFrequentChar("")` | `null` |

Edit `index.js`. The bottom of the file prints labelled results.
