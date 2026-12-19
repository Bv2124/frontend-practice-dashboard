# Count vowels

**Loop once over the string and count characters that belong to a small vowel set.** Lower casing first makes the check case insensitive.

## Analogy
A bouncer with a short guest list (`a e i o u`): everyone in the queue is checked against the list once, and he keeps a tally.

## Key points
- A `Set` lookup is O(1); `"aeiou".includes(ch)` is also fine for 5 letters.
- Normalise case once: `ch.toLowerCase()` per character or `str.toLowerCase()` for the whole string.
- Regex version: `(str.match(/[aeiou]/gi) || []).length`. Remember `match` returns `null` when there is no match.
- Iterate with `for...of` to be safe with emoji and other surrogate pairs.
- Accented letters (`é`) are not in the set. To count them, normalise with `str.normalize("NFD")` and strip the combining marks first.

## What to say in the interview
"I keep the vowels in a Set, lower case the input once and walk the string, adding one when a character is in the set. That is O(n) time and O(1) space. A regex works too, but I must remember that match returns null when nothing matches."

## Common mistakes
- Forgetting upper case letters.
- `str.match(/[aeiou]/g).length` crashing with `TypeError` on a string without vowels.
- Treating `y` as a vowel without being asked.

## Common follow-up questions
- Count each vowel separately?
- Handle accents and other languages?
- Regex vs loop performance?
