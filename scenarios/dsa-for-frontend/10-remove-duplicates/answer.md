# Remove duplicates

**Removing duplicates keeps one copy of each distinct value.**
A Set does it in one line for any array; a write pointer does it in place when the array is sorted.

## Analogy
A guest list at the door. You cross out a name the second time it shows up. For a sorted list you just compare each name with the one before it.

## Key points
- `[...new Set(arr)]` is O(n) and keeps the first occurrence and the order.
- Set uses SameValueZero, so `NaN` equals `NaN` and `0` equals `-0`.
- Sorted input: equal values are neighbours, so compare with the last written value.
- Write pointer `k`: the next unique value goes to `nums[k]`, then `k++`.
- Objects need a key (id) because two equal looking objects are different references.

## What to say in the interview
For the general case I use a Set: spreading it back gives unique values in first-seen order in O(n). If the array is sorted I can do it in place with a write pointer: I only copy a value when it differs from the last written one, and I return the new length. That is O(n) time and O(1) extra space.

## Common mistakes
- Using `indexOf` inside `filter`: it works but is O(n squared).
- Deleting items with `splice` inside a loop: O(n squared) and skips items when the index is not adjusted.
- Assuming the sorted version works on unsorted data.
- Forgetting that objects are compared by reference.

## Common follow-up questions
- How would you remove duplicates from an array of objects by an id field?
- How does Set compare `NaN`, `0` and `-0`?
- Can you do it with O(1) extra space if the array is sorted? Explain the write pointer.
- How would you keep the LAST occurrence instead of the first?
