# Palindrome

**A palindrome reads the same from left to right and from right to left.**
The standard check walks two pointers inwards and compares the characters that matter.

## Analogy
Two people reading the same sentence, one from each end. If they ever say different letters, it is not a palindrome.

## Key points
- Normalise: lower case, keep only letters and digits.
- Two pointers: skip junk characters, compare, move inwards.
- Stop when the pointers cross: you only need to check half the string.
- Use a Unicode aware test such as `/[\p{L}\p{N}]/u` so non English letters work.
- Time O(n), space O(1).

## What to say in the interview
I use two pointers. I move each pointer past characters that are not letters or digits, compare the lower cased characters, and return false on the first mismatch. If the pointers meet, it is a palindrome. That is O(n) time and O(1) space, and an empty string is a palindrome.

## Common mistakes
- Forgetting to ignore case or punctuation.
- Using `str === str.split('').reverse().join('')` without cleaning the string first.
- Returning false for an empty string.
- Using a regex like `/[a-z0-9]/` that drops letters such as 'é'.

## Common follow-up questions
- How would you make it O(1) extra space?
- How would you check if a string can become a palindrome after deleting at most one character?
- How does your solution treat accented letters such as 'é'?
- How would you find the longest palindromic substring?
