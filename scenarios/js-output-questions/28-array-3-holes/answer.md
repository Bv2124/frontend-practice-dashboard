# Array(3) holes

**`Array(3)` makes an array with length 3 but no elements: the slots are "holes", not `undefined`.** Many array methods skip holes, which causes surprising results.

## Analogy
Three **empty parking spaces with no number painted on them**. The array knows there are 3 spaces, but nobody can say what is in them, so `map` just drives past.

## Output
```
1. [ <3 empty items> ]
2. 3
3. [ <3 empty items> ]
4. [ 0, 1, 2 ]
5. [ 0, 1, 2 ]
6. [ 0, 0, 0 ]
7. visited: 2
8. false
9. [ '0', '2' ]
10. --
11. [ [ 'x' ], [ 'x' ] ]
12. [ [ 'x' ], [] ]
```

## Key points
- Node prints holes as `<3 empty items>`.
- `map`, `forEach`, `filter`, `reduce` skip holes; the result of `map` keeps the holes.
- `Array.from(arr, fn)` and `[...arr]` turn holes into real `undefined` values, so `map` works afterwards.
- `Array(3).fill(0)` fills every slot.
- `1 in [1, , 3]` is `false` and `Object.keys` omits the hole.
- `Array(n).fill([])` shares ONE inner array between all slots (mutating one changes all).
- Create independent rows with `Array.from({ length: n }, () => [])`.

## What to say in the interview
"`Array(3)` creates holes, so `map` skips them and returns the holes again. I use `Array.from({ length: n }, fn)` to build real arrays. And `fill` with an object reuses the same reference, so I use a factory function instead."

## Common mistakes
- `new Array(5).map((_, i) => i)` and expecting `[0,1,2,3,4]`.
- `Array(3).fill([])` for a grid and sharing rows by accident.

## Common follow-up questions
- How does `Array(3)` differ from `Array.of(3)`?
- What does `Array(3.5)` do?
