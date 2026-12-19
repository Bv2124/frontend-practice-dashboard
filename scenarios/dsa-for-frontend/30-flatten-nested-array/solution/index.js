/**
 * WHAT:  flatten(arr, depth) (recursive) and flattenIterative(arr) (stack).
 * WHY:   Very common frontend question (it is Array.prototype.flat). It tests
 *        recursion, Array.isArray, mutation awareness and recursion limits.
 * HOW:
 *   1. Walk the array item by item.
 *   2. Array item and depth left -> go inside it with depth - 1.
 *   3. Any other item -> append it to ONE shared result array.
 *   4. Iterative: keep a stack, pop items, push array children back, then reverse once.
 * EDGE CASES: empty arrays, nested empty arrays, null/undefined/objects inside,
 *             depth 0, depth 1, very deep nesting, input must not change.
 * COMPLEXITY: O(n) time over all items. Recursive uses O(d) stack for depth d;
 *             iterative keeps its own stack on the heap.
 */
import assert from "node:assert";

// Brute force idea: repeat `result = [].concat(...result)` until no array is left.
// It works, but it copies the data again and again (quadratic).

function flatten(arr, depth = Infinity) {
  const result = [];

  // STEP 1: inner helper shares ONE result array, so we never copy repeatedly.
  function walk(items, levelsLeft) {
    for (const item of items) {
      // STEP 2: only real arrays are opened, and only while we have depth left.
      // COMMON MISTAKE: typeof item === "object" is also true for null and objects.
      if (Array.isArray(item) && levelsLeft > 0) {
        walk(item, levelsLeft - 1);
      } else {
        // STEP 3: a plain value (or an array we must keep because depth ran out).
        result.push(item);
      }
    }
  }

  walk(arr, depth);
  return result;
}

function flattenIterative(arr) {
  const result = [];

  // STEP 4: the stack replaces the call stack. Copy so we never mutate the input.
  // Analogy: a pile of boxes on the table, always open the top one.
  const stack = [...arr];

  while (stack.length > 0) {
    const item = stack.pop();
    if (Array.isArray(item)) {
      // Push children in their normal order. We always take from the END of the
      // stack, so the whole array is processed right to left.
      // INTERVIEW TIP: say that you read right to left and reverse once at the end.
      for (let i = 0; i < item.length; i++) {
        stack.push(item[i]);
      }
    } else {
      result.push(item);
    }
  }

  // COMMON MISTAKE: forgetting this reverse gives the right items in the wrong order.
  // Items were popped from the end, so the result is reversed: fix it once.
  return result.reverse();
}

// ---------- demo and checks ----------
const show = (label, value) => console.log(label, JSON.stringify(value));
show("1. deep:", flatten([1, [2, [3, [4]]]]));
show("2. depth 1:", flatten([1, [2, [3, [4]]]], 1));
show("3. empty:", flatten([]));
show("4. only empty arrays:", flatten([[], [[]]]));
show("5. keeps null and objects:", flatten([1, null, [{ a: 1 }, "a"]]));
show("6. iterative:", flattenIterative([1, [2, [3, [4]], 5]]));

assert.deepStrictEqual(flatten([1, [2, [3, [4]]]]), [1, 2, 3, 4]);
assert.deepStrictEqual(flatten([1, [2, [3, [4]]]], 1), [1, 2, [3, [4]]]);
assert.deepStrictEqual(flatten([1, [2, [3, [4]]]], 2), [1, 2, 3, [4]]);
assert.deepStrictEqual(flatten([1, [2]], 0), [1, [2]]); // depth 0 changes nothing
assert.deepStrictEqual(flatten([]), []);
assert.deepStrictEqual(flatten([[], [[]]]), []);
assert.deepStrictEqual(flatten([1, [], 2]), [1, 2]);
assert.deepStrictEqual(flatten([1, null, [undefined, "a"]]), [1, null, undefined, "a"]);
assert.deepStrictEqual(flatten([{ a: 1 }, [{ b: 2 }]]), [{ a: 1 }, { b: 2 }]);
assert.deepStrictEqual(flatten(["ab", ["cd"]]), ["ab", "cd"]); // strings stay whole
assert.deepStrictEqual(flatten([[[[[5]]]]]), [5]);

// Same answers as the built in.
const sample = [1, [2, [3, [4, [5, [6]]]]], [], [[7], 8]];
assert.deepStrictEqual(flatten(sample), sample.flat(Infinity));
assert.deepStrictEqual(flatten(sample, 2), sample.flat(2));

// The input must not be changed.
const input = [1, [2, [3]]];
flatten(input);
flattenIterative(input);
assert.deepStrictEqual(input, [1, [2, [3]]]);

// Iterative version: same results, and order is kept.
assert.deepStrictEqual(flattenIterative([1, [2, [3, [4]], 5]]), [1, 2, 3, 4, 5]);
assert.deepStrictEqual(flattenIterative(sample), sample.flat(Infinity));
assert.deepStrictEqual(flattenIterative([]), []);
assert.deepStrictEqual(flattenIterative([[], [[]]]), []);

// Very deep nesting: 50000 levels. Recursion could overflow here, the stack version does not.
let deep = [1];
for (let i = 0; i < 50000; i++) deep = [deep];
assert.deepStrictEqual(flattenIterative(deep), [1]);

console.log("7. all checks passed");
