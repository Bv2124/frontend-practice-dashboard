# Longest common prefix

**The longest common prefix is the starting part that all strings share.**
Scan column by column and stop as soon as one string disagrees or runs out.

## Analogy
Several people reading the same sentence aloud together. You stop at the first word where someone says something different.

## Key points
- The answer length is at most the length of the shortest string.
- Vertical scan: for each column index i, compare every string's character with the first string's.
- Stop when a string is too short or has a different character.
- Return `first.slice(0, i)` at the stopping point.
- An empty array or an empty string means an empty prefix.

## What to say in the interview
I scan column by column using the first string as the reference. For each index I check that every other string has the same character there. At the first mismatch or at the end of a shorter string I return the prefix so far. It is O(S) where S is the total number of characters, with O(1) extra space, and an empty list returns an empty string.

## Common mistakes
- Not checking that the current index is inside the other string (reading `undefined` and comparing wrongly).
- Forgetting the empty array.
- Using `indexOf(prefix) === 0` but never shortening the prefix correctly.
- Returning `null` instead of an empty string when there is no prefix.

## Common follow-up questions
- How would you solve it with sorting? (compare only the first and the last string)
- How does a Trie help when you have many queries?
- What is the complexity in terms of the total number of characters?
- How would you find the longest common SUFFIX?
