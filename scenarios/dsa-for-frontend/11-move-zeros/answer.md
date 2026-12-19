# Move zeros

**Move zeros pushes every zero to the end of the array without disturbing the order of the other values.**
A read pointer scans the array, a write pointer remembers where the next non-zero value belongs.

## Analogy
Shuffling people in a line so that everyone wearing a hat steps forward and fills the gaps, while the people without hats end up at the back.

## Key points
- Two pointers: `i` reads every element, `k` is where the next non-zero goes.
- Copy each non-zero to `nums[k++]`, then fill the rest with zeros.
- Swapping instead of copying avoids the second loop: swap `nums[i]` and `nums[k]` when `nums[i] !== 0`.
- Order of non-zero values stays stable.
- In place means O(1) extra memory; the filter and concat version is O(n).

## What to say in the interview
I keep a write index k. As I scan, every non-zero element is written to position k and k moves forward. Then I fill the remaining positions with zeros. It is one pass, O(n) time, O(1) space, it keeps the order, and it works on empty or all-zero arrays.

## Common mistakes
- Creating a new array when the task says in place.
- Using `sort()` with a comparator that breaks the order of non-zero values.
- Calling `splice` and `push` inside the loop: O(n squared) and skips elements after a removal.
- Using a loose check like `!nums[i]` which also treats `NaN` or an empty string as zero.

## Common follow-up questions
- Can you do it with the minimum number of writes? (swap only when i !== k)
- How would you move all zeros to the front instead?
- How would this change for 'move all elements equal to X to the end'?
- Why is `nums.sort()` not a valid solution here?
