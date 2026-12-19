# Longest substring without repeating characters

**The sliding window technique keeps a range of the string that is always valid and grows or shrinks it as you scan.**
Here the window may never contain the same character twice, so a repeat pushes the left edge forward.

## Analogy
A train window: you look at a stretch of the landscape. When a tree you already saw appears again, you slide the left edge of your view just past the first tree.

## Key points
- Brute force: check every substring for duplicates, O(n cubed) or O(n squared) with a Set.
- Window [left, right]. A Map stores the last index where each character was seen.
- On a repeat inside the window: `left = max(left, lastIndex + 1)`.
- Update the answer with `right - left + 1` at every step.
- Both pointers only move forward, so the total work is O(n).

## What to say in the interview
I use a sliding window with a Map of last seen indexes. I move right one step at a time; if the current character was seen at or after left, I move left to one past that index. After each step I update the best length with right minus left plus one. Both pointers only move forward, so it is O(n) time and O(k) space. The max with left protects against the case like abba.

## Common mistakes
- Setting `left = lastIndex + 1` without `Math.max`, which moves the window backwards on `"abba"`.
- Confusing substring (continuous) with subsequence.
- Resetting the Set completely on every repeat (O(n squared)).
- Forgetting the empty string.

## Common follow-up questions
- Why is `Math.max(left, lastIndex + 1)` needed? Show the input `"abba"`.
- How would you return the substring itself, not only its length?
- How would you handle emoji (surrogate pairs)?
- How does this change for 'at most k distinct characters'?
