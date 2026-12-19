# Top K frequent elements

Write `topKFrequent(nums, k)` that returns the `k` values that appear **most often** in the array `nums`.

## Requirements

1. Return an array of at most `k` distinct values, ordered from the **most frequent to the least frequent**.
2. If several values have the same frequency, the one that appeared **first** in `nums` comes first.
3. If `k` is larger than the number of distinct values, return all distinct values (still ordered).
4. If `k <= 0` or `nums` is empty, return `[]`.
5. Do not change `nums`.
6. A simple `O(n log n)` solution is acceptable. Aim for **O(n)** time using buckets, and be ready to explain both.

## Examples

| Call | Result |
|---|---|
| `topKFrequent([1, 1, 1, 2, 2, 3], 2)` | `[1, 2]` |
| `topKFrequent([4], 1)` | `[4]` |
| `topKFrequent([5, 3, 5, 3, 7], 2)` | `[5, 3]` (tie: 5 was seen first) |
| `topKFrequent([1, 2, 3], 5)` | `[1, 2, 3]` |
| `topKFrequent([1, 2, 2], 0)` | `[]` |
| `topKFrequent([], 3)` | `[]` |
| `topKFrequent([-1, -1, 0, 0, 0], 1)` | `[0]` |

Edit `index.js`. The bottom of the file prints labelled results.
