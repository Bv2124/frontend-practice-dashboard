# Default sort() is lexicographic

**`Array.prototype.sort()` without a compare function sorts by string value, not by number.** It also sorts the array in place and puts `undefined` at the end.

## Analogy
Sorting books by the **first letter of the title as written**: "10 Things" lands before "9 Lives" because `"1"` comes before `"9"`, even though 9 is the smaller number.

## Output
```
1. [ 1, 10, 100, 25, 9 ]
2. [ 1, 9, 10, 25, 100 ]
3. [ 'B', 'C', 'a', 'b' ]
4. [ 1, 2, 3, undefined, undefined ]
5. true [ 1, 2, 3 ]
6. [ 3, 1, 2 ] [ 3, 2, 1 ]
7. [ -1, -2, 0, 3 ]
```

## Key points
- Elements are converted with `String(x)` and compared code unit by code unit.
- `[10, 9, 1, 100, 25].sort()` gives `[1, 10, 100, 25, 9]`.
- Use a compare function for numbers: `(a, b) => a - b`.
- Uppercase letters come before lowercase ones (`"C" < "a"`).
- `undefined` values are always moved to the end, without calling the compare function.
- `sort` mutates and returns the same array: `sorted === original`.
- Copy first (`[...arr].sort()` or `arr.toSorted()`) to keep the original.

## What to say in the interview
"The default sort is string based, so numbers must be sorted with `(a, b) => a - b`. It also mutates the array, so in React state I copy first. The result of the compare function only needs to be negative, zero or positive."

## Common mistakes
- Sorting numbers without a compare function.
- Writing `a > b` as the comparator (returns a boolean, not a number).
- Sorting React state directly and mutating it.

## Common follow-up questions
- How would you sort strings with accents correctly (`localeCompare`)?
- How would you sort by two keys?
