/**
 * WHAT:  unique(array) and uniqueBy(array, keyFn) remove duplicates and keep
 *        the first occurrence in the original order.
 * WHY:   A hashing question in disguise. Shows you reach for a Set instead of
 *        an O(n squared) indexOf loop and know the NaN / reference rules.
 * HOW:
 *   1. unique is a Set spread: a Set stores each value once, in insertion order.
 *   2. uniqueBy keeps a Set of seen keys and filters items whose key is new.
 * EDGE CASES: NaN (equal to itself in a Set), 0 and -0, 1 vs "1", objects by
 *   reference, empty array, input not mutated.
 * COMPLEXITY: O(n) time, O(n) space.
 */
const assert = require("node:assert");

// STEP 1: the Set does the work. Analogy: a guest list at the door.
// INTERVIEW TIP: Set uses SameValueZero, so NaN equals NaN (indexOf cannot find NaN).
function unique(array) {
  return [...new Set(array)];
}

// STEP 2: for records use a key. The first item with each key wins.
function uniqueBy(array, keyFn) {
  const seen = new Set();
  return array.filter((item) => {
    const key = keyFn(item);
    if (seen.has(key)) return false; // duplicate: drop
    seen.add(key); // first time: remember it and keep the item
    return true;
  });
}

// COMMON MISTAKE (do not do this): array.filter((x, i) => array.indexOf(x) === i)
// is O(n squared) and drops every NaN.

// ---- demo and checks ----
assert.deepStrictEqual(unique([1, 2, 2, 3, 1]), [1, 2, 3]);
console.log("1. numbers:", JSON.stringify(unique([1, 2, 2, 3, 1])));

assert.deepStrictEqual(unique(["a", "A", "a"]), ["a", "A"]);
console.log("2. strings:", JSON.stringify(unique(["a", "A", "a"])));

const special = unique([NaN, NaN, 0, -0]);
assert.strictEqual(special.length, 2);
assert.ok(Number.isNaN(special[0]));
assert.strictEqual(special[1], 0);
console.log("3. NaN and zero:", String(special));

assert.deepStrictEqual(unique([1, "1"]), [1, "1"]);
console.log("4. types:", JSON.stringify(unique([1, "1"])));

const people = [{ id: 1, n: "x" }, { id: 1, n: "y" }, { id: 2, n: "z" }];
assert.deepStrictEqual(uniqueBy(people, (p) => p.id), [people[0], people[2]]);
console.log("5. by id:", JSON.stringify(uniqueBy(people, (p) => p.id)));

// objects are compared by reference in unique
const o = { a: 1 };
assert.strictEqual(unique([o, o, { a: 1 }]).length, 2);
console.log("6. objects by reference: 2");

assert.deepStrictEqual(unique([]), []);
const input = [3, 3, 1];
unique(input);
assert.deepStrictEqual(input, [3, 3, 1]);
console.log("7. empty and no mutation:", JSON.stringify(unique([])), JSON.stringify(input));
