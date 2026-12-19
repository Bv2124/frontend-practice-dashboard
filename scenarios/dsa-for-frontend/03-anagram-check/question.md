# Anagram check

Write `isAnagram(a, b)` that returns `true` when `b` is a rearrangement of the characters of `a` (same characters, same counts), otherwise `false`.
The comparison is **case-sensitive** and every character counts, including spaces.

## Constraints
- Both arguments are strings, possibly empty.
- Two empty strings are anagrams.

## Examples
| a | b | Output |
|---|---|---|
| `"listen"` | `"silent"` | `true` |
| `"rat"` | `"car"` | `false` |
| `"aab"` | `"abb"` | `false` |
| `"a"` | `"ab"` | `false` |
| `""` | `""` | `true` |

## Expected complexity
O(n) time with a counting map, O(k) space where k is the number of distinct characters.
