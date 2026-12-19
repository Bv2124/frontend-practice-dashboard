/**
 * WHAT:  Dedupes arrays with Set and Map, and shows what "equal" means for them.
 * WHY:   Common coding-round tool and a source of small output surprises.
 * HOW:
 *   1. Set keeps each value once using SameValueZero equality.
 *   2. A Map keyed by id keeps one object per id (last write wins).
 *   3. Insertion order is kept.
 * EDGE CASES: NaN, 0 and -0, objects by reference, string vs number.
 */

// STEP 1: dedupe primitives. Order of first appearance is kept.
// 2 and "2" differ; NaN equals NaN; 0 and -0 are the same.
const values = [1, 2, 2, "2", NaN, NaN, 0, -0, 3, 1];
console.log("1.", [...new Set(values)]);

// STEP 2: objects are compared by reference, so nothing is removed.
// COMMON MISTAKE: expecting size 1 because the content is equal.
console.log("2.", new Set([{ a: 1 }, { a: 1 }]).size);

// STEP 3: indexOf uses strict equality (NaN !== NaN), includes uses SameValueZero.
console.log("3.", values.indexOf(NaN), values.includes(NaN));

// STEP 4: dedupe objects by id with a Map. The LAST one wins the value,
// but the key keeps its original position (id 1 stays first).
const users = [
  { id: 1, name: "A" },
  { id: 2, name: "B" },
  { id: 1, name: "C" },
];
const byId = new Map(users.map((u) => [u.id, u]));
console.log("4.", [...byId.values()].map((u) => u.name));

// STEP 5: "first one wins" using a Set of ids we have already seen.
// INTERVIEW TIP: this is O(n), the findIndex trick is O(n squared).
const seen = new Set();
const firstWins = users.filter((u) => {
  if (seen.has(u.id)) return false;
  seen.add(u.id);
  return true;
});
console.log("5.", firstWins.map((u) => u.name));

// STEP 6: strings are iterable, so unique letters are one line.
console.log("6.", [...new Set("hello")].join(""));

// STEP 7: add is chainable and ignores duplicates.
const s = new Set([1, 2]);
s.add(2).add(3);
console.log("7.", s.size, [...s]);

// STEP 8: Map keys use the same equality: 1 and "1" are different keys.
const m = new Map([[1, "a"]]);
m.set("1", "b");
m.set(NaN, "c");
console.log("8.", m.size, m.get(1), m.get("1"), m.get(NaN));
