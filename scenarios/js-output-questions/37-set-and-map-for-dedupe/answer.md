# Set and Map for dedupe

**A `Set` stores unique values and a `Map` stores unique keys, so both remove duplicates in O(1) per item.** Uniqueness uses SameValueZero: primitives by value, objects by reference.

## Analogy
A **guest list at the door**: each name can appear once. A guest named "2" (text) is a different person from guest 2 (number), and two people with identical outfits (two equal-looking objects) are still two people.

## Output
```
1. [ 1, 2, '2', NaN, 0, 3 ]
2. 2
3. -1 true
4. [ 'C', 'B' ]
5. [ 'A', 'B' ]
6. helo
7. 3 [ 1, 2, 3 ]
8. 3 a b c
```

## Key points
- `[...new Set(arr)]` is the shortest way to dedupe primitives; it keeps the first occurrence and the original order.
- `1` and `"1"` are different values.
- `NaN` equals `NaN` for a Set (but `indexOf(NaN)` is `-1`, while `includes(NaN)` is `true`).
- `0` and `-0` count as the same value.
- Objects: `new Set([{a:1},{a:1}]).size` is `2`.
- Dedupe by key: `new Map(items.map(i => [i.id, i]))`. The LAST item wins, but the key keeps its first position.
- For "first wins" use `filter` with `findIndex` (O(n²)) or check `has` on a `Set` of seen ids.
- Strings are iterable: `[...new Set("hello")]` gives the unique letters.

## What to say in the interview
"I use a Set for primitives, it is O(n) and keeps order. For objects I key them with a Map by id. I mention that the last duplicate wins in a Map, and that NaN and -0 are handled by SameValueZero."

## Common mistakes
- Expecting a Set to deduplicate objects with equal content.
- Using `indexOf` to find `NaN`.
- Not knowing which duplicate wins when you build a Map.

## Common follow-up questions
- How would you compute the union and intersection of two arrays?
- When would you use an object instead of a Map?
