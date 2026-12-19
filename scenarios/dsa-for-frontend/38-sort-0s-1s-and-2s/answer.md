# Sort 0s, 1s and 2s

**Use three pointers (`low`, `mid`, `high`) to push 0s to the front and 2s to the back in one pass.** This is the Dutch national flag algorithm: O(n) time, O(1) space, no sorting function.

## Analogy
Sorting laundry into three piles standing in a hallway: whites on the left end, colours in the middle, darks on the right end. You walk along the pile in the middle, throwing each item to the correct end.

## Key points
- Invariant (always true while looping):
  - `arr[0 .. low-1]` are all 0
  - `arr[low .. mid-1]` are all 1
  - `arr[mid .. high]` are not yet looked at
  - `arr[high+1 .. end]` are all 2
- Loop while `mid <= high`.
- Value 0: swap `arr[mid]` with `arr[low]`, then `low++` and `mid++`. (The value that comes from `low` is known to be 1, so `mid` can advance.)
- Value 1: just `mid++`.
- Value 2: swap `arr[mid]` with `arr[high]`, then `high--`. **Do not move `mid`**: the value that arrived from `high` is unknown.
- Counting sort (count then overwrite) is also O(n) but needs two passes.
- Built in `sort` is O(n log n) and sorts by string unless you give a comparator.
- This is the three way partition used inside quicksort to handle many equal keys.

## What to say in the interview
"The simple answer is sort, which is O(n log n). Because there are only three values I can do it in one pass with three pointers. `low` is the next slot for a 0, `high` the next slot for a 2, and `mid` scans. A 0 is swapped to `low`, a 2 is swapped to `high`, a 1 stays. After swapping with `high` I do not advance `mid` because the incoming value has not been checked. It is O(n) time and O(1) space."

## Common mistakes
- Advancing `mid` after swapping with `high`, which can leave a 2 or 0 unchecked.
- Looping while `mid < high` instead of `mid <= high` (misses the last element).
- Using `arr.sort()` without a comparator and thinking it is numeric (it is fine here only because the digits are single characters, which is a coincidence).
- Allocating three new arrays and concatenating them (works, but not in place).

## Common follow-up questions
- Why do we not increment `mid` after the 2 swap?
- Three way partitioning in quicksort?
- What if there are k different colours?
