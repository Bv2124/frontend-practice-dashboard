/**
 * WHAT:  sortBy(items, rules) returns a new array sorted by one or more rules
 *        ({ key, dir }), like a sortable data table. compareValues(a, b) compares
 *        two single values (numbers, strings, dates, missing values).
 * WHY:   Sorting objects with a comparator is everyday front end work (tables, lists).
 *        Interviewers check that you know the comparator contract, stability,
 *        that sort mutates, and how to chain several keys.
 * HOW:
 *   1. getValue reads a key or a dot path safely.
 *   2. compareValues returns <0, 0 or >0 for two values, with missing values last.
 *   3. sortBy copies the array, then sorts with a comparator that walks the rules.
 *   4. The first rule that does not tie decides. desc flips the sign (but not for
 *      missing values, they stay last).
 *   5. If every rule ties we return 0, so the stable sort keeps the original order.
 * EDGE CASES: no rules, missing keys, ties, mixed case strings, dates, nested paths.
 * COMPLEXITY: O(n log n) comparisons, each O(r) for r rules. O(n) extra space for the copy.
 */
import assert from "node:assert";

const isMissing = (value) => value === undefined || value === null;

// STEP 1: read "address.city" safely. Optional chaining stops at the first missing piece.
function getValue(item, path) {
  return path.split(".").reduce((obj, key) => obj?.[key], item);
}

// STEP 2: compare two values and return a comparator style number.
function compareValues(a, b) {
  // Missing values go last. Analogy: unlabeled boxes always go at the back of the shelf.
  if (isMissing(a) && isMissing(b)) return 0;
  if (isMissing(a)) return 1;
  if (isMissing(b)) return -1;

  // Dates compare by time stamp.
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();

  // COMMON MISTAKE: a - b on strings gives NaN. Use localeCompare for text.
  if (typeof a === "string" && typeof b === "string") return a.localeCompare(b);

  // Numbers (and booleans) compare numerically.
  if (typeof a === "number" && typeof b === "number") return a - b;
  if (typeof a === "boolean" && typeof b === "boolean") return Number(a) - Number(b);

  // Mixed types: fall back to comparing their text so the result is still consistent.
  return String(a).localeCompare(String(b));
}

function sortBy(items, rules) {
  // STEP 3: copy first. COMMON MISTAKE: items.sort(...) changes the caller's array,
  // which is a bug when it is React state or props.
  return [...items].sort((left, right) => {
    // STEP 4: the first rule that does not tie decides the order.
    for (const { key, dir = "asc" } of rules) {
      const a = getValue(left, key);
      const b = getValue(right, key);
      const result = compareValues(a, b);

      if (result !== 0) {
        // Missing values must stay last for desc too, so only flip real values.
        const hasMissing = isMissing(a) || isMissing(b);
        return dir === "desc" && !hasMissing ? -result : result;
      }
    }
    // STEP 5: a tie on every rule. Returning 0 keeps the original order because
    // Array.prototype.sort is stable (ES2019).
    // INTERVIEW TIP: this is why a secondary "sort by name" then "sort by age" trick works.
    return 0;
  });
}

// ---------- demo and checks ----------
const people = [
  { id: 1, name: "Carol", age: 30, address: { city: "Oslo" } },
  { id: 2, name: "alice", age: 25, address: { city: "Rome" } },
  { id: 3, name: "Bob", age: 30, address: { city: "Athens" } },
  { id: 4, name: "Dave", address: { city: "Oslo" } },
  { id: 5, name: "Eve", age: 25, address: { city: "Lima" } },
];
const ids = (list) => list.map((p) => p.id);
const show = (label, list) => console.log(label, JSON.stringify(ids(list)));

show("1. age asc:", sortBy(people, [{ key: "age" }]));
show("2. age desc:", sortBy(people, [{ key: "age", dir: "desc" }]));
show("3. age desc, name asc:", sortBy(people, [{ key: "age", dir: "desc" }, { key: "name" }]));
show("4. name asc:", sortBy(people, [{ key: "name" }]));
show("5. city asc, id desc:", sortBy(people, [{ key: "address.city" }, { key: "id", dir: "desc" }]));
show("6. no rules:", sortBy(people, []));

assert.deepStrictEqual(ids(sortBy(people, [{ key: "age" }])), [2, 5, 1, 3, 4]); // stable ties, Dave last
assert.deepStrictEqual(ids(sortBy(people, [{ key: "age", dir: "desc" }])), [1, 3, 2, 5, 4]); // Dave still last
assert.deepStrictEqual(ids(sortBy(people, [{ key: "age", dir: "desc" }, { key: "name" }])), [3, 1, 2, 5, 4]);
assert.deepStrictEqual(ids(sortBy(people, [{ key: "name" }])), [2, 3, 1, 4, 5]); // alice, Bob, Carol, Dave, Eve
assert.deepStrictEqual(ids(sortBy(people, [{ key: "address.city" }, { key: "id", dir: "desc" }])), [3, 5, 4, 1, 2]);
assert.deepStrictEqual(ids(sortBy(people, [])), [1, 2, 3, 4, 5]);
assert.deepStrictEqual(ids(sortBy(people, [{ key: "address.zip" }])), [1, 2, 3, 4, 5]); // all missing: nothing moves
assert.deepStrictEqual(ids(sortBy([], [{ key: "age" }])), []);

// The original array is untouched.
assert.deepStrictEqual(ids(people), [1, 2, 3, 4, 5]);
assert.notStrictEqual(sortBy(people, []), people);

// Dates compare by time.
const events = [
  { id: "b", at: new Date("2024-05-02") },
  { id: "a", at: new Date("2024-01-10") },
  { id: "c", at: new Date("2024-12-31") },
];
assert.deepStrictEqual(sortBy(events, [{ key: "at" }]).map((e) => e.id), ["a", "b", "c"]);
assert.deepStrictEqual(sortBy(events, [{ key: "at", dir: "desc" }]).map((e) => e.id), ["c", "b", "a"]);

// compareValues contract: negative, zero, positive.
assert.ok(compareValues(1, 2) < 0);
assert.ok(compareValues(2, 1) > 0);
assert.strictEqual(compareValues(2, 2), 0);
assert.ok(compareValues("apple", "Banana") < 0); // localeCompare: human order, not char codes
assert.ok(compareValues(undefined, 5) > 0); // missing goes last
assert.ok(compareValues(5, null) < 0);
assert.strictEqual(compareValues(undefined, null), 0);

console.log("7. all checks passed");
