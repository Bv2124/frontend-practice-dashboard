# Group anagrams

Write `groupAnagrams(strs)` that groups the words that are anagrams of each other and returns an array of groups.

## Constraints
- Order of groups: by the first appearance of each group in the input.
- Order inside a group: the same order as in the input.
- Duplicates are kept. Empty strings are valid words. An empty input returns `[]`.
- The comparison is case-sensitive.

## Examples
| strs | Output |
|---|---|
| `["eat", "tea", "tan", "ate", "nat", "bat"]` | `[["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]` |
| `[""]` | `[[""]]` |
| `["a"]` | `[["a"]]` |
| `["ab", "ba", "ab"]` | `[["ab", "ba", "ab"]]` |
| `[]` | `[]` |

## Expected complexity
O(n * k log k) time (n words of length k) with sorted keys, O(n * k) space.
