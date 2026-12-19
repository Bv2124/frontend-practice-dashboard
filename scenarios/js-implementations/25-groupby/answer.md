# groupBy

**`groupBy` sorts the items of an array into buckets named by a key function.** It is the everyday "group orders by status" helper.

## Analogy
**Sorting laundry** into piles: for each piece you decide the pile (white, dark, colours) and drop it there. At the end you have one stack per pile.

## Key points
- One pass over the array: O(n) time and memory.
- Create the bucket lazily: `(result[key] ||= []).push(item)`.
- String shortcut: `typeof iteratee === "function" ? iteratee : (item) => item[iteratee]`.
- Pass `(item, index)` to the iteratee, as lodash does.
- Use `Object.create(null)` for the result if keys can be user data (`__proto__`, `constructor`). Or return a `Map`.
- Modern JS has `Object.groupBy(array, fn)` and `Map.groupBy` (Node 21+, current browsers).

## What to say in the interview
"I loop once, compute a key with the iteratee, create the bucket if it does not exist and push the item. The input stays untouched and the order inside each group is the original order. I accept a string shortcut for property access, and I use a null prototype object so odd keys cannot clash with `Object.prototype`."

## Common mistakes
- Using `if (!result[key])` on a normal object and colliding with inherited keys (`constructor`).
- Mutating the input.
- Forgetting that numeric keys become strings.
- Overwriting the bucket instead of appending to it.

## Common follow-up questions
- Implement `countBy` and `keyBy` with the same pattern.
- When would you prefer a `Map` as the result?
- How do you group by two fields?
