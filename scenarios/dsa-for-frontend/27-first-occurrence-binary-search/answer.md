# First occurrence with binary search

**When a match is found, do not stop: save the index and keep searching the left half for an earlier match.** The same trick, mirrored, finds the last occurrence.

## Analogy
Looking for the **first page** of a chapter in a book: when you land on a page of that chapter, you do not stop, you keep flipping backwards until the chapter starts.

## Key points
- Plain binary search returns *some* match. With duplicates it can be any of them.
- On `arr[mid] === target` set `result = mid` and `high = mid - 1` (first), or `low = mid + 1` (last).
- Still O(log n): every step halves the window.
- Count = `last - first + 1`; if first is `-1` the count is `0`.
- This is the "lower bound" idea used by many library functions and by "search insert position".
- Walking left from a found match can degrade to O(n) when the whole array is one value.

## What to say in the interview
"A normal binary search can stop on any duplicate. When I hit the target I store the index as my best answer and continue on the left side with high = mid - 1. When the window is empty, the stored index is the leftmost match. The last occurrence is the mirror, and the count is last minus first plus one, all in O(log n)."

## Common mistakes
- Returning at the first match (gives any duplicate, not the first).
- Not initialising `result` to `-1`, so missing values return garbage.
- Walking left with a `while` after finding a match (O(n) worst case).
- Computing the count with `last - first` (off by one).

## Common follow-up questions
- Search insert position (lower bound)?
- Count of elements smaller than x?
- Binary search on a rotated sorted array?
