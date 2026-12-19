# Longest substring without repeating characters

Write `lengthOfLongestSubstring(s)` that returns the length of the longest **substring** (continuous part) of `s` that has **no repeated characters**.

## Constraints
- `s` may be empty.
- Compare characters exactly (case-sensitive, spaces count).
- Aim for O(n) time.

## Examples
| s | Output | Longest substring |
|---|---|---|
| `"abcabcbb"` | `3` | `"abc"` |
| `"bbbbb"` | `1` | `"b"` |
| `"pwwkew"` | `3` | `"wke"` |
| `"abba"` | `2` | `"ab"` or `"ba"` |
| `"dvdf"` | `3` | `"vdf"` |
| `" "` | `1` | a single space |
| `""` | `0` | empty |

## Expected complexity
O(n) time, O(k) space (k = size of the character set).
