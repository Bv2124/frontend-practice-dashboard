# Binary search

**Binary search finds a value in a sorted array by repeatedly checking the middle element and discarding the half that cannot contain the target.** It runs in O(log n) instead of O(n).

## Analogy
Looking up a word in a **paper dictionary**: you open the middle, see if your word is before or after, and keep only that half. You never read every page.

## Key points
- It only works on **sorted** data.
- Loop condition is `low <= high`: when they are equal there is still one candidate left.
- Move `low = mid + 1` or `high = mid - 1`. Using just `mid` can create an infinite loop.
- `mid = low + Math.floor((high - low) / 2)` avoids overflow in languages with fixed size integers (JavaScript is safe, but it is a good habit to mention).
- 1,000,000 items need at most about 20 comparisons.
- Iterative is O(1) space; recursive uses O(log n) stack.

## What to say in the interview
"The array is sorted, so I keep a window [low, high]. I look at the middle: if it equals the target I return it, if it is smaller I move low past mid, otherwise I move high before mid. The window halves every step, so it is O(log n) time and O(1) space."

## Common mistakes
- `while (low < high)` that skips the last single candidate.
- `low = mid` / `high = mid` causing an endless loop.
- Running it on unsorted data and trusting the result.
- Forgetting the empty array.

## Common follow-up questions
- First or last occurrence with duplicates?
- Recursive version and its space cost?
- Binary search on the answer (not on an array)?
