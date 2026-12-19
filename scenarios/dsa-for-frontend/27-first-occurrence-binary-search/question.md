# First occurrence with binary search

The array is sorted ascending and may contain **duplicates**. Return the index of the **first** (leftmost) occurrence of `target`, or `-1` if it is missing.

## Requirements

1. `firstOccurrence(sortedArray, target)` returns the lowest index holding `target`, or `-1`.
2. `lastOccurrence(sortedArray, target)` returns the highest such index, or `-1`.
3. `countOccurrences(sortedArray, target)` returns how many times `target` appears (use the two functions above).
4. Everything must run in **O(log n)** time. A linear scan or "find one match, then walk left" is not accepted.

## Examples

| Call | Result |
|---|---|
| `firstOccurrence([1, 2, 2, 2, 3], 2)` | `1` |
| `lastOccurrence([1, 2, 2, 2, 3], 2)` | `3` |
| `countOccurrences([1, 2, 2, 2, 3], 2)` | `3` |
| `firstOccurrence([5, 5, 5, 5], 5)` | `0` |
| `firstOccurrence([1, 3, 5], 4)` | `-1` |
| `firstOccurrence([], 1)` | `-1` |
| `countOccurrences([1, 3, 5], 4)` | `0` |

Edit `index.js`. The bottom of the file prints labelled results.
