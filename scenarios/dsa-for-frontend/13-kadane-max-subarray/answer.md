# Kadane max subarray

**Kadane's algorithm finds the best continuous subarray sum in one pass.**
At each element it chooses between extending the running subarray or starting a new one at that element.

## Analogy
A hiker tracking total altitude gain on a trail. If the path so far has been a net loss, forget it and start counting again from here.

## Key points
- Keep `current` (best sum ending at this index) and `best` (best seen anywhere).
- `current = Math.max(n, current + n)`: a negative running sum is dead weight, drop it.
- Initialise with the first element, not with 0, otherwise all-negative input returns 0 instead of the largest negative.
- It is dynamic programming with O(1) memory because only the previous state is needed.
- Brute force: all pairs (i, j) with a running sum, O(n squared).

## What to say in the interview
For each number I decide whether to extend the current subarray or start a new one at this number, with current equals max of the number and current plus the number. I track the best value seen. I start from the first element so all-negative arrays return the largest negative number. It is one pass, O(n) time and O(1) space.

## Common mistakes
- Initialising `best` with 0, which is wrong for arrays of negative numbers.
- Resetting `current` to 0 when it is negative and then forgetting to compare with the single element.
- Mixing up subarray (continuous) and subsequence (not continuous).
- Forgetting the empty array.

## Common follow-up questions
- How would you also return the start and end indexes of the best subarray?
- How would you handle an array where all numbers are negative if an empty subarray is NOT allowed?
- How does the circular version (maximum circular subarray) change the idea?
- What is the 2D version of this problem?
