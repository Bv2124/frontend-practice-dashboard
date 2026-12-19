# Anagram check

**Two strings are anagrams when they contain the same characters the same number of times, in any order.**
Compare character counts instead of comparing order.

## Analogy
Two bags of Scrabble tiles. If you can empty both bags and every letter matches, the bags hold an anagram.

## Key points
- Different length means not an anagram. Check that first.
- Sorting both strings and comparing is simple: O(n log n).
- A frequency Map is O(n): add counts for `a`, subtract counts for `b`.
- If a count would go below zero (or the character is missing), return false right away.
- For lower case a to z only, an array of 26 numbers is a faster Map.

## What to say in the interview
First I compare the lengths. Then I count the characters of the first string in a Map and walk the second string, decrementing the counts. If a character is missing or its count is already zero, it is not an anagram. This is O(n) time and O(k) space, better than sorting at O(n log n).

## Common mistakes
- Only checking that both strings use the same set of letters (ignores counts: 'aab' vs 'abb').
- Forgetting the length check.
- Using an object as the counter and hitting keys like `constructor` (prefer a Map).
- Sorting with `sort()` on a string. Strings have no sort, you must split first.

## Common follow-up questions
- How would you ignore case and spaces?
- What changes if the strings only contain lower case English letters (hint: a fixed size array of 26)?
- How would you group a list of words into anagram groups?
- What is the space complexity if the alphabet is Unicode?
