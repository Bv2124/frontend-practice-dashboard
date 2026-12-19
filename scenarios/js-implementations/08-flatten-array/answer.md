# flatten array

**Flattening turns a nested array into a single level array.** The depth argument controls how many levels are opened.

## Analogy
**Unpacking moving boxes**: some boxes contain smaller boxes. Depth 1 opens only the big boxes; infinite depth opens every box until only items are left.

## Key points
- Recursive solution: for each item, if it is an array call `flatten(item, depth - 1)`, else push the item.
- Base case: `depth <= 0` means "do not open any more arrays".
- `Array.isArray` is the correct test (not `typeof`, not `instanceof` across frames).
- Iterative solution: an explicit stack (an array you push and pop). Pop an item; if it is an array push its items back; otherwise add it to the result. Reverse the result at the end.
- Recursion depth is limited by the call stack (roughly 10 000 frames). The stack version has no such limit.
- Native `flat` skips holes. Using `forEach` (which skips holes) matches this.
- Complexity: O(n) time over all elements (n = total number of items, nested included), O(n) extra space.
- One liner `arr.reduce((acc, x) => acc.concat(x), [])` flattens one level but copies the accumulator every time (O(n squared)).

## What to say in the interview
"I loop over the items and recurse into arrays while depth is greater than zero, otherwise I push the item. For huge nesting I switch to an explicit stack, because recursion depth is limited by the call stack. Both are O(n)."

## Common mistakes
- Mutating the input array.
- Flattening strings or array-likes by mistake.
- Off by one on depth (`depth - 1` for the recursive call, stop at `0`).
- Using `concat` in a loop for large inputs (quadratic).
- Forgetting to reverse the output of the stack version.

## Common follow-up questions
- Complexity?
- Recursion vs stack?
- What does `flat()` do with holes?
