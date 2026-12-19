# Capitalize words

**Lower case the whole string, then upper case every character that starts a word.** A word starts at the beginning of the string or right after whitespace, so one regex does the job in a single pass.

## Analogy
A teacher fixing names on a class list: first she rubs out every capital letter (everything lower case), then she writes one capital letter at the start of each name.

## Key points
- `/(^|\s)\S/gu` matches "start of string or a whitespace, then one non space character".
- `replace(regex, fn)` calls `fn(match)` for each hit. `match.toUpperCase()` upper cases the letter and leaves the whitespace as it was.
- The `u` flag makes `\S` match a whole code point, so characters outside the basic plane are not cut in half.
- Lower casing first (`toLowerCase()`) fixes `"hELLO"` into `"Hello"`.
- Alternative: `str.split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(" ")`. Splitting on a single space keeps multiple spaces (they become empty words). `split(/\s+/)` would lose them.
- `charAt(0)` is safe on an empty string (returns `""`); `w[0].toUpperCase()` throws on it.
- Strings are immutable. Every step creates a new string, so this is O(n) time and O(n) space.

## What to say in the interview
"I lower case the string, then use a regex that matches the start of the string or a whitespace followed by a character, and upper case each match. That is one pass, O(n), and it keeps the original spacing. If the interviewer prefers no regex I would split on a single space, upper case the first character of each piece, and join back with a space."

## Common mistakes
- `split(/\s+/)` then `join(" ")`: collapses tabs and repeated spaces, which changes the input.
- Forgetting to lower case the rest of the word (`"hELLO"` stays `"HELLO"`).
- `word[0].toUpperCase()` crashing on empty strings created by double spaces.
- Mutating the input string in your head: strings are immutable, you must return the new value.

## Common follow-up questions
- Title case that skips small words ("of", "and")?
- Hyphens and apostrophes: is `"dog-friendly"` one word or two?
- Locale rules (`toLocaleUpperCase("tr")`)?
