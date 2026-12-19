# Capitalize words

Write `capitalizeWords(str)` that returns the string with the **first letter of every word in upper case** and the rest of each word in lower case.

## Requirements

1. A **word** is any run of non whitespace characters. Words are separated by whitespace (space, tab, newline).
2. The first character of each word becomes upper case, every other character becomes lower case.
3. All original whitespace is **kept exactly as it was** (multiple spaces, leading and trailing spaces, tabs).
4. Digits, punctuation and emoji are left alone. A word that starts with a digit or a symbol simply has nothing to upper case.
5. An empty string returns `""`.
6. Do not mutate anything and do not use a loop over indexes with string concatenation in a hot path. `replace` with a regex, or `split` / `map` / `join`, is expected.
7. Expected complexity: **O(n) time, O(n) space**.

## Examples

| Call | Result |
|---|---|
| `capitalizeWords("hello world")` | `"Hello World"` |
| `capitalizeWords("hELLO wORLD")` | `"Hello World"` |
| `capitalizeWords("  keep   my  spaces ")` | `"  Keep   My  Spaces "` |
| `capitalizeWords("3 blind mice")` | `"3 Blind Mice"` |
| `capitalizeWords("it's a dog-friendly cafe")` | `"It's A Dog-friendly Cafe"` |
| `capitalizeWords("")` | `""` |

Edit `index.js`. The bottom of the file prints labelled results.
