# arr.length = 0

**`arr.length = 0` empties the existing array in place, while `arr = []` just points the variable at a new array.** Anyone else holding the old array only sees the change in the first case.

## Analogy
`length = 0` is **erasing the whiteboard** everyone shares. `arr = []` is **walking away to a new whiteboard**; the people at the old one still see the old drawing.

## Output
```
1. [ 1, 2 ]
2. [ 1, 2, <2 empty items> ]
3. [] true []
4. [ 1, 2, 3 ] []
5. []
6. 6 [ 1, 2, 3, <2 empty items>, 6 ]
7. RangeError
8. [] [ 1, 2, 3 ]
```

## Key points
- Setting `length` smaller deletes elements from the end.
- Setting it larger adds holes: `[1, 2, <2 empty items>]`.
- `ref === a` stays `true` after `a.length = 0`: it is the same array object.
- `b = []` creates a new array. The `alias` still holds `[1, 2, 3]`.
- Assigning to `d[5]` on a 3 item array makes length 6 with holes in between.
- A negative or non integer length throws a `RangeError`.
- `splice(0)` also empties in place and returns the removed items.
- With `const arr`, you cannot reassign, so `arr.length = 0` is how you clear it.
- In React state, do not mutate: set a new empty array with `setItems([])`.

## What to say in the interview
"Setting `length` to zero clears the same array object, so every reference sees it. Reassigning with `[]` only changes my variable. I use `length = 0` for a shared buffer, and a new array when I work with immutable state."

## Common mistakes
- Using `arr = []` and expecting other references to be cleared.
- Mutating a React state array instead of setting a new one.
- Writing a huge index and creating a sparse array by accident.

## Common follow-up questions
- What happens to the old array when `arr = []` and no one references it?
- How do you remove only the last N items using `length`?
