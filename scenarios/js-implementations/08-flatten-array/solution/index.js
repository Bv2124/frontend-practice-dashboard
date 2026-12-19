/**
 * WHAT:  flatten(arr, depth) like Array.prototype.flat, and flattenDeep(arr) without recursion.
 * WHY:   A classic: tests recursion, base cases, and knowing the call stack limit.
 * HOW:
 *   1. Walk the items. Open arrays only while depth > 0 (recursion, depth - 1).
 *   2. Other items are pushed as they are.
 *   3. flattenDeep uses an explicit stack: pop, push array items back, collect the rest.
 * EDGE CASES: depth 0, Infinity, holes, strings are not flattened, huge nesting.
 * COMPLEXITY: O(n) time and O(n) space, n = total number of items (nested included).
 */
import assert from "node:assert";

function flatten(arr, depth = 1) {
  const result = [];
  // STEP 1: forEach skips holes in sparse arrays, just like the native flat().
  arr.forEach((item) => {
    // STEP 2: open the array only if we still have depth left.
    if (Array.isArray(item) && depth > 0) {
      // COMMON MISTAKE: forgetting `depth - 1` gives infinite flattening.
      const inner = flatten(item, depth - 1);
      for (const value of inner) result.push(value);
    } else {
      result.push(item);
    }
  });
  return result;
}

function flattenDeep(arr) {
  // STEP 3: an explicit stack replaces the call stack. Analogy: a pile of unopened boxes.
  const stack = [...arr];
  const result = [];

  while (stack.length > 0) {
    const item = stack.pop();
    if (Array.isArray(item)) {
      // Push the items of the box back on the pile. (A loop avoids spread argument limits.)
      for (let i = 0; i < item.length; i++) stack.push(item[i]);
    } else {
      result.push(item);
    }
  }

  // STEP 4: we popped from the END, so the result is backwards.
  // INTERVIEW TIP: mention why the reverse is needed.
  return result.reverse();
}

// ---------- checks (throw if the implementation is wrong) ----------
function main() {
  const nested = [1, [2, [3, [4]]]];

  console.log("1. depth 1:", JSON.stringify(flatten(nested)));
  assert.deepStrictEqual(flatten(nested), [1, 2, [3, [4]]]);
  console.log("2. depth 2:", JSON.stringify(flatten(nested, 2)));
  assert.deepStrictEqual(flatten(nested, 2), [1, 2, 3, [4]]);
  console.log("3. Infinity:", JSON.stringify(flatten(nested, Infinity)));
  assert.deepStrictEqual(flatten(nested, Infinity), [1, 2, 3, 4]);

  const shallow = [1, [2]];
  const copy = flatten(shallow, 0);
  console.log("4. depth 0 is a copy:", JSON.stringify(copy), copy !== shallow);
  assert.deepStrictEqual(copy, [1, [2]]);
  assert.notStrictEqual(copy, shallow);

  // Same results as the native method.
  for (const depth of [0, 1, 2, 3, Infinity]) {
    assert.deepStrictEqual(flatten(nested, depth), nested.flat(depth));
  }

  console.log("5. hole removed:", JSON.stringify(flatten([1, , 3])));
  assert.deepStrictEqual(flatten([1, , 3]), [1, 3]);

  // Strings, objects and null are items, not containers.
  const mixed = ["ab", { a: [1] }, null, [undefined]];
  console.log("6. non arrays stay items:", flatten(mixed, Infinity).length);
  assert.deepStrictEqual(flatten(mixed, Infinity), ["ab", { a: [1] }, null, undefined]);

  // The input is not modified.
  assert.deepStrictEqual(nested, [1, [2, [3, [4]]]]);

  // Empty inputs.
  assert.deepStrictEqual(flatten([]), []);
  assert.deepStrictEqual(flatten([[], [[]]], Infinity), []);

  console.log("7. flattenDeep:", JSON.stringify(flattenDeep([1, [2, [3, [4, [5]]]]])));
  assert.deepStrictEqual(flattenDeep([1, [2, [3, [4, [5]]]]]), [1, 2, 3, 4, 5]);
  assert.deepStrictEqual(flattenDeep([[1, 2], 3, [[4], 5]]), [1, 2, 3, 4, 5]);

  // Very deep nesting: recursion would overflow the call stack, the stack version does not.
  let deep = [0];
  for (let i = 1; i < 50000; i++) deep = [deep, i];
  const flat = flattenDeep(deep);
  console.log("8. 50 000 levels deep:", flat.length, "items");
  assert.strictEqual(flat.length, 50000);
  assert.strictEqual(flat[0], 0);
  assert.strictEqual(flat[49999], 49999);
}

main();
console.log("All flatten array checks passed");
