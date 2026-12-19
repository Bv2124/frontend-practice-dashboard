# Flatten nested array

**Flattening visits every element and, whenever the element is itself an array, flattens that array too.** Recursion is the natural fit; an explicit stack removes the recursion depth limit.

## Analogy
Unpacking **nested boxes**: open a box, put loose items on the table, and open every smaller box you find inside until only items are left.

## Key points
- `Array.isArray` is the correct test. `typeof [] === "object"`, but so is `null`.
- Recursive: append plain values to ONE shared result array and recurse into child arrays. Avoid `result.push(...flatten(child))` on huge arrays: spreading can hit argument limits.
- `depth` handling: only open a child array while `depth > 0`, and pass `depth - 1` down.
- Iterative: put the items on a stack, pop from the end, push array children back, and reverse the result once at the end to restore the original order.
- Built in: `arr.flat(Infinity)`. Mention it, then implement it.
- Do not mutate the input and do not flatten strings (they are not arrays).

## What to say in the interview
"I loop through the array. If an item is an array I recurse with depth minus one, otherwise I append it to a shared result array. That is O(n) over all items. If nesting can be very deep I switch to an explicit stack to avoid a stack overflow. I use Array.isArray and keep null and objects intact."

## Common mistakes
- Using `typeof item === "object"` (treats `null` and plain objects as arrays).
- Using `concat` recursively and creating many temporary arrays (quadratic).
- Getting the order reversed when using a stack.
- Forgetting the `depth` argument or passing the same depth down (never decreasing).

## Common follow-up questions
- Flatten an object into dot keys?
- Recursive vs iterative trade off?
- What does `flat` do to holes in sparse arrays?
