# Merge two unsorted arrays and sort

**Merging unsorted arrays means concatenating them first, then sorting once.**
You must give `sort()` a numeric comparator, otherwise JavaScript sorts numbers as text.

## Analogy
Pouring two boxes of mixed LEGO bricks into one tray and then ordering them by size. You cannot use the 'two sorted piles' shortcut because neither pile was ordered.

## Key points
- Spread into a new array: `[...a, ...b]`. This also protects the inputs.
- `sort()` without a comparator converts to strings: 10 comes before 9.
- Comparator `(x, y) => x - y` sorts ascending, `y - x` descending.
- Sorting is O(k log k) where k = n + m.
- Alternative: sort each array then use the two pointer merge. Same big O, no real gain for unsorted data.

## What to say in the interview
I build a new array with the spread operator so I do not mutate the inputs, then I sort it with a numeric comparator, because the default sort compares strings. The cost is O(k log k) for k total elements.

## Common mistakes
- Calling `sort()` with no comparator on numbers.
- Sorting `a.concat(b)` in place is fine, but `a.sort()` would mutate the input.
- Writing a comparator that returns a boolean (`x > y`): it is not a valid comparator.
- Using `x - y` with values that may overflow or be `NaN` without saying so.

## Common follow-up questions
- Why does `[10, 9, 1].sort()` give `[1, 10, 9]`?
- What sorting algorithm does V8 use for `Array.prototype.sort` and is it stable?
- How would you also remove duplicates from the merged result?
- When is it better to sort both arrays and then merge them with two pointers?
