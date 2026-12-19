# map / filter / reduce polyfills

**`map`, `filter` and `reduce` are loops with a callback.** `map` transforms every item, `filter` keeps some items, `reduce` folds everything into one value.

## Analogy
A **bakery line**: `map` decorates each cake, `filter` removes the cakes that failed inspection, `reduce` puts all cakes in one box, one at a time.

## Key points
- Add to `Array.prototype`. Use a normal `function` (not arrow) so `this` is the array.
- The callback gets `(value, index, array)`. Use `callback.call(thisArg, ...)`.
- Validate: `typeof callback !== "function"` throws `TypeError`.
- Holes: native methods skip missing indexes. `i in array` tells a hole from a real `undefined`.
- Read the length once before the loop (items added during the loop are not visited).
- `reduce` needs care: initial value present or not? `arguments.length` (or a rest parameter) tells you, because `undefined` can be a valid initial value.
- Empty array without initial value throws `TypeError: Reduce of empty array with no initial value`.
- `map` can be written with `reduce`, but a plain loop is faster and clearer.
- Complexity: O(n) time, O(n) extra space for `map` and `filter`, O(1) for `reduce`.

## What to say in the interview
"I loop over the array by index, call the callback with value, index and array, and bind `thisArg`. `map` writes to the same index of a new array, `filter` pushes the items that pass, and `reduce` carries an accumulator. For `reduce` I check whether an initial value was passed by counting arguments, and I throw on an empty array without one. I skip holes with `in`."

## Common mistakes
- Using an arrow function so `this` is not the array.
- `initialValue === undefined` to detect a missing initial value (breaks `reduce(fn, undefined)`).
- Forgetting the `index` and `array` arguments.
- Not skipping holes.
- Mutating the original array.

## Common follow-up questions
- Implement `map` with `reduce`?
- `forEach` vs `map`?
- Async callbacks in `map`?
