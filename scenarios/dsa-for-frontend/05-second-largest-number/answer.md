# Second largest number

**The second largest number is the biggest value that is strictly smaller than the maximum.**
Track the two best values while walking the array once.

## Analogy
A race where you only remember the gold and silver medallists. A new runner can push silver to bronze (forgotten) or beat silver only.

## Key points
- Sort and take the second element: easy but O(n log n) and needs dedupe.
- One pass: keep `largest` and `second`, start both as `null` (not 0, because values can be negative).
- If `n > largest`: `second = largest`, `largest = n`.
- Else if `n < largest` and (`second` is null or `n > second`): `second = n`.
- Equal to the largest is skipped, which handles duplicates.

## What to say in the interview
I keep two variables, largest and second, both starting as null. For each number, if it beats the largest, the old largest becomes the second. Otherwise, if it is strictly less than the largest and greater than the second, it replaces the second. One pass, O(n) time, O(1) space, and all-equal arrays return null.

## Common mistakes
- Initialising with 0 or `Infinity` and breaking on negative numbers.
- Letting a duplicate of the maximum become the second largest ([5, 5, 4] must give 4).
- Sorting the original array and mutating it.
- Forgetting arrays with fewer than two distinct values.

## Common follow-up questions
- How would you find the k-th largest number? (heap, quickselect)
- What changes if duplicates are allowed to count as the second largest?
- Why can you not start `largest` at 0?
- How would you find the second smallest?
