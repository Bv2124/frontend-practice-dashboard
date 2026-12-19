# delete and the in operator

**`in` asks "does this key exist anywhere on the object or its prototype chain?", and `delete` removes an OWN property (not inherited ones, and it does not shift array items).**

## Analogy
`in` is asking **"is this item on the menu, including the parent restaurant's menu?"**. `delete` is **crossing a line out of your own menu**; the parent's menu is untouched.

## Output
```
1. 'b' in obj: true | value is undefined: true
2. 'c' in obj: false
3. 'toString' in obj: true
4. hasOwn toString: false
5. delete obj.a: true | 'a' in obj: false
6. delete missing key: true
7. still there: from parent
8. array: 1,,3 | length: 3 | 1 in arr: false
9. in on arrays: false true
10. delete locked.id: false | id: 1
```

## Key points
- `"b" in obj` is `true` even when the value is `undefined`: it checks the key, not the value.
- `in` includes inherited keys (`"toString" in {}` is `true`). Use `Object.hasOwn(obj, key)` for own keys only.
- `delete obj.key` removes an own property and returns `true` (also when there was nothing to delete).
- `delete` cannot remove an inherited property; the value is still reachable from the prototype.
- On arrays, `delete arr[1]` leaves a **hole**: the length does not change and the other items do not move.
- `in` on arrays checks indexes, not values: `3 in [10, 20, 30]` is `false`.
- `delete` returns `false` for non-configurable properties (in sloppy mode; it throws in strict mode).

## What to say in the interview
"`in` checks key existence including the prototype chain, even for undefined values; `Object.hasOwn` checks own keys. `delete` removes only own properties and, on arrays, leaves a hole instead of shifting, so I use `splice` or `filter` for arrays."

## Common mistakes
- Checking existence with `obj.key !== undefined` (misses keys whose value is `undefined`).
- Using `delete` on an array and expecting it to shrink.
- Expecting `delete child.inherited` to remove the prototype's property.
- Using `in` on an array to look for a value.

## Common follow-up questions
- How would you remove an item from an array properly?
- What is the difference between `Object.hasOwn` and `obj.hasOwnProperty`?
- Why is `delete` considered slow for performance sensitive objects?
