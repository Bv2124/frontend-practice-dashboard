# Character frequency

**Walk the string once and keep a counter object (hash map): `counts[ch] = (counts[ch] || 0) + 1`.** Lookups and updates are O(1), so the whole job is O(n).

## Analogy
A **tally sheet** at an election: each ballot (character) adds one stroke next to that name.

## Key points
- Hash map (object or `Map`) = O(1) average read and write.
- `for...of` iterates by code point, so `"😀"` counts once. `str[i]` or `split("")` would split it into two broken halves.
- Plain objects reorder integer like keys (`"1"`, `"2"`) numerically; `Map` keeps insertion order for every key type.
- `(counts[ch] || 0) + 1` is the classic idiom. `??` works too.
- Tie breaking must be defined: strict `>` while scanning keeps the first character that reached the best count.
- Same pattern solves anagrams, first non repeating character and top K frequent elements.

## What to say in the interview
"I use a hash map as a counter and loop once with for...of so Unicode characters are not split. Each character costs O(1), so the total is O(n) time and O(k) space for k distinct characters. For the most frequent one I scan the counts and only replace the best on a strictly greater count, so ties go to the character seen first."

## Common mistakes
- Splitting emoji with `str.split("")` or index loops.
- Initialising with `counts[ch]++` (gives `NaN` when undefined).
- Not defining what happens on ties or empty input.
- Assuming object key order for digit characters.

## Common follow-up questions
- Object vs Map for counting?
- Case insensitive counting?
- First non repeating character?
