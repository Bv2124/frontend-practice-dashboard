# String compression

**Run length encoding replaces each run of equal characters with the character plus its count.** One pass over the string builds the result; if it is not shorter, return the original.

## Analogy
Reading a number aloud: instead of saying "seven seven seven seven" you say "four sevens". You only keep the *what* and the *how many*.

## Key points
- Track the current character and a run counter. When the next character differs (or the string ends), flush the run.
- Flushing after the loop is the classic forgotten step: the last run is never followed by a different character.
- Collect pieces in an array and `join("")` once. Repeated `+=` can create many temporary strings.
- Counts may have more than one digit (`a12`), so the compressed length is not simply `2 * runs`.
- Return the original when compression does not help: `a1b1c1` is longer than `abc`.

## What to say in the interview
"I scan once, counting the length of each run. When the character changes I push the character and its count into an array, and after the loop I flush the last run. I join the array and return it only if it is shorter than the input, otherwise the original. It is O(n) time and O(n) space."

## Common mistakes
- Forgetting the last run after the loop.
- Comparing lengths wrongly (returning the compressed string when it is equal or longer).
- Dropping the count for runs of length 1 when the spec says to keep it.
- Starting with `str[0]` on an empty string.

## Common follow-up questions
- Write `decompress`. What if the original text has digits?
- Compress in place on a character array with O(1) extra space?
- Why `join` instead of `+=`?
