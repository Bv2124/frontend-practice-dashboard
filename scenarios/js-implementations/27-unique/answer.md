# unique

**`unique` removes duplicates from an array by remembering what it has already seen.** A `Set` makes the "have I seen this?" check O(1).

## Analogy
A **guest list at the door**: for every arriving guest the doorman checks the list. Already inside? Turn them away. New? Write the name down and let them in.

## Key points
- One liner: `[...new Set(array)]`. A Set keeps insertion order and ignores duplicates.
- `Set` uses SameValueZero: `NaN` is equal to `NaN` and `0` equals `-0`. `indexOf` cannot find `NaN`, `includes` can.
- Different types are different: `1` and `"1"` are both kept.
- Objects and arrays are compared by reference, so use `uniqueBy` with a key (id) for records.
- `filter` + `indexOf` is O(n squared). The Set version is O(n).
- Keep the first occurrence by checking the Set before adding.

## What to say in the interview
"The simple answer is `[...new Set(arr)]`. It is O(n), keeps order, and treats `NaN` as equal to itself. For objects I use a `uniqueBy` with a key function and a Set of seen keys, because `Set` compares objects by reference. I avoid nested `indexOf` calls since they make it quadratic."

## Common mistakes
- Using `indexOf` and failing on `NaN`.
- Expecting `Set` to compare objects by content.
- Sorting first and comparing neighbours (changes the order).
- Mutating the original array with `splice`.

## Common follow-up questions
- Deduplicate objects by deep equality (JSON key or a hash).
- Keep the last occurrence instead of the first.
- How does `Array.prototype.includes` differ from `indexOf`?
