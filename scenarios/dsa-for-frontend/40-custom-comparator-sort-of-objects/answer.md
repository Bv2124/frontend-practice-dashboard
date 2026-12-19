# Custom comparator sort of objects

**A comparator is a function `(a, b) => number`: negative puts `a` first, positive puts `b` first, zero keeps the order.** For many fields, chain comparators: use the next one only when the previous returns 0.

## Analogy
Sorting a library shelf: first by author, and when two books have the same author, by title, and when the title also matches, by year. Each rule is only used to break the ties of the rule before it.

## Key points
- `Array.prototype.sort` sorts **in place** and, with no comparator, sorts by string value (`[10, 9, 1].sort()` gives `[1, 10, 9]`).
- Comparator rules: return `< 0`, `0` or `> 0`. Returning a boolean (`a > b`) is a bug.
- Numbers: `a - b` (ascending). Beware of `Infinity - Infinity` and `NaN`.
- Strings: `a.localeCompare(b)` handles accents and case in a human way. Use `Intl.Collator` for speed with many comparisons.
- Dates: compare `getTime()` or subtract them.
- Multi key: `for (const rule of rules) { const r = compare(...); if (r !== 0) return r; } return 0;`
- Missing values: decide before applying `desc`, otherwise `desc` would move them to the front. A common rule is "missing values last".
- Sort is **stable** since ES2019: ties keep their original order. That is why a secondary sort by "last click" works.
- To avoid mutating props or state in React, always copy first: `[...items].sort(...)` or `items.toSorted(...)`.
- Complexity: O(n log n) comparisons. Each comparison is O(r) for r rules.

## What to say in the interview
"I write a `compareValues` function that handles numbers, strings and dates, and puts null and undefined last. Then `sortBy` copies the array and sorts it with a comparator that walks the rules in order, multiplies by minus one for descending, and returns the first non zero result. Since sort is stable in modern engines, items that tie on every rule keep their order. I copy the array first because sort mutates, which would be a bug for React state."

## Common mistakes
- Sorting React state in place (`state.sort(...)`), which mutates it and may not re-render.
- `sort((a, b) => a > b)`: returns a boolean, not a number, so the result is unreliable.
- `a - b` with strings gives `NaN`.
- Applying `desc` to missing values so they jump to the top.
- Using default `sort()` for numbers.
- Comparing strings with `<` and being surprised that "Zebra" comes before "apple" (capital letters first).

## Common follow-up questions
- Stable vs unstable sort?
- Natural sort order ("item2" before "item10") with `localeCompare(b, undefined, { numeric: true })`?
- Sorting large lists many times (cache keys)?
