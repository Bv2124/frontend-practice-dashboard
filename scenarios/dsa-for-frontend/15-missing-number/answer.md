# Missing number

**The missing number is the one value from 0..n that does not appear in the array.**
Either subtract the actual sum from the expected sum, or XOR everything so that matching pairs cancel.

## Analogy
A classroom roll call with numbered chairs 0 to n. If you add up the numbers of the students sitting and compare with the sum of all chairs, the gap is the empty chair.

## Key points
- Expected sum of 0..n is `n(n+1)/2` (Gauss).
- Missing = expected sum - actual sum. O(n) time, O(1) space.
- XOR trick: `a ^ a = 0` and `a ^ 0 = a`, so XOR of all indexes and values leaves the missing number.
- A Set (store all, then check 0..n) is O(n) space.
- Sorting then scanning is O(n log n).

## What to say in the interview
The range is 0 to n, so the expected sum is n times n plus one over two. I subtract the sum of the array and what is left is the missing number. If overflow were a concern I would use XOR over indexes and values. Both run in O(n) time and O(1) space, and an empty array correctly returns 0.

## Common mistakes
- Using the formula with `nums.length - 1` instead of `nums.length`.
- Sorting and then forgetting the case where the missing number is `n` (the last one) or `0`.
- Using a boolean array when O(1) space is asked.
- Assuming the array is sorted.

## Common follow-up questions
- What are the overflow risks of the sum formula in other languages, and how does XOR avoid them?
- How would you find the missing number if the array were sorted? (binary search)
- What if TWO numbers are missing?
- What if numbers can repeat? How do you find the duplicate and the missing one?
