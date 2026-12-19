# Merge two sorted arrays

**Merging two sorted arrays combines them into one sorted array with a single pass.**
Two pointers always pick the smaller front element, exactly like the merge step of merge sort.

## Analogy
Two sorted piles of exam papers. You look at the top paper of each pile and always move the lower score to the new pile.

## Key points
- Pointers `i` and `j` start at 0. Compare `a[i]` and `b[j]`.
- Take the smaller one and advance only that pointer.
- After the loop, one array may still have items: append the rest.
- Using `<=` and taking from `a` first keeps the merge stable.
- Concat plus sort is shorter but O((n+m) log(n+m)); the pointer version is linear.

## What to say in the interview
Because both arrays are sorted, I use two pointers. I compare the current elements, push the smaller one to the result and move that pointer. When one array is exhausted I append the remainder of the other. That is O(n + m) time, better than concatenating and sorting.

## Common mistakes
- Concatenating and sorting with the default `sort()`, which compares as strings ([10, 9] becomes [10, 9] not [9, 10]).
- Forgetting to copy the leftover elements of the longer array.
- Mutating the input arrays with `shift()` (also O(n) per call).
- Advancing both pointers at once.

## Common follow-up questions
- How would you merge in place if the first array has extra space at the end (LeetCode 88)?
- How would you merge k sorted arrays? (min heap)
- Where does this merge step appear in merge sort?
- What is the complexity of concatenating and calling `sort()` instead?
