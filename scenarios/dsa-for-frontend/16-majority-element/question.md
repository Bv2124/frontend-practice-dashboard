# Majority element

Write `majorityElement(nums)` that returns the element that appears **more than** `nums.length / 2` times.
If no such element exists, return `null`. An empty array also returns `null`.

## Constraints
- Do not assume a majority exists: verify it before returning.
- Values may be negative.
- Aim for O(n) time and O(1) extra space (Boyer-Moore voting).

## Examples
| nums | Output |
|---|---|
| `[3, 2, 3]` | `3` |
| `[2, 2, 1, 1, 1, 2, 2]` | `2` |
| `[1]` | `1` |
| `[-1, -1, 2]` | `-1` |
| `[1, 2, 3]` | `null` |
| `[1, 1, 2, 2]` | `null` (exactly half is not more than half) |
| `[]` | `null` |

## Expected complexity
O(n) time, O(1) space.
