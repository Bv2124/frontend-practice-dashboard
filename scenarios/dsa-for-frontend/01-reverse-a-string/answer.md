# Reverse a string

**Reversing a string means building a new string whose characters appear in the opposite order.**
Because JavaScript strings are immutable, you reverse a copy (usually an array of characters) and join it back.

## Analogy
Reading a line of beads from right to left and threading them on a new string. The old string never changes.

## Key points
- Strings are immutable, so you always create a new one.
- Array version: `[...str].reverse().join('')` is short and correct for emoji.
- Two pointer version: swap `chars[left]` and `chars[right]` while `left < right`. This is the pattern for many array problems.
- Spread (`[...str]`) iterates by code point, `split('')` iterates by UTF-16 code unit and breaks emoji.
- Time O(n), space O(n).

## What to say in the interview
I will split the string into code points, swap characters from both ends with two pointers, and join the result. It runs in O(n) time and O(n) space. I use the spread operator instead of split so emoji do not get broken. Empty and single character strings work without special code.

## Common mistakes
- Using `split('')` and breaking emoji or other surrogate pairs.
- Building the result with `result += str[i]` and forgetting that this is O(n) per step in some engines (still fine here, but say it).
- Trying to modify the string in place: `str[0] = 'x'` silently does nothing.
- Looping while `left <= right` and swapping the middle element with itself (harmless but shows you did not think about it).

## Common follow-up questions
- Why does `'a😀b'.split('').reverse().join('')` give a broken result?
- How would you reverse the words of a sentence but keep each word as it is?
- Can you reverse a string in place in JavaScript? Why or why not?
- How would you handle combining characters such as 'e' plus an accent (grapheme clusters)?
