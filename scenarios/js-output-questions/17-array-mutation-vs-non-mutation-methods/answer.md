# Array mutation vs non-mutation methods

**Some array methods change the array in place (`sort`, `reverse`, `push`, `splice`...), while others return a new array and leave the original alone (`map`, `filter`, `slice`, `concat`, `toSorted`...).**

## Analogy
Editing a **Google Doc in place** (mutating) vs **making a copy** and editing the copy (non-mutating). Everyone who has the link sees the in-place changes.

## Output
```
1. sorted: 1,2,3 | same array? true
2. slice: 1,2 | nums: 1,2,3
3. splice removed: 2 | nums: 1,3
4. push returned: 3 | nums: 1,3,9
5. reverse: 9,3,1 | nums: 9,3,1
6. map: 18,6,2 | concat: 9,3,1,100
7. toSorted: 1,3,9 | nums: 9,3,1
8. forEach returns: undefined
9. const list: still allowed
```

## Key points
- Mutating: `push`, `pop`, `shift`, `unshift`, `splice`, `sort`, `reverse`, `fill`, `copyWithin`.
- Non-mutating: `map`, `filter`, `slice`, `concat`, `flat`, `join`, `includes`, and the newer `toSorted`, `toReversed`, `toSpliced`, `with`.
- `sort` and `reverse` mutate AND return the same array reference.
- `push` returns the new length, `splice` returns the removed items.
- `const` only stops reassigning the variable, it does not stop mutating the array.
- In React state, never mutate: copy first (`[...arr]`, `toSorted`).

## What to say in the interview
"`sort`, `reverse`, `splice` and `push` mutate the array, `map`, `filter`, `slice` and `toSorted` return a new one. I avoid mutation of shared data, especially React state, by copying first or using the non-mutating versions."

## Common mistakes
- Sorting a prop or state array directly (`items.sort(...)`).
- Mixing up `slice` (copy, safe) with `splice` (edits the array).
- Using `forEach` and expecting a returned array.
- Expecting `const arr` to be immutable.

## Common follow-up questions
- How would you remove an item from an array without mutating it?
- What is the default `sort` comparison and why is it risky for numbers?
- What are `toSorted`, `toSpliced` and `with` and which Node versions support them?
