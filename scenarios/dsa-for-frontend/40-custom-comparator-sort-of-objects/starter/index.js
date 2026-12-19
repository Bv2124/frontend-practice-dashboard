/**
 * Implement compareValues(a, b) and sortBy(items, rules).
 * Read question.md for the rules. The demo at the bottom prints results.
 */

// Reads a value from an object by key or dot path ("address.city").
function getValue(item, path) {
  // TODO: split the path on "." and walk down the object. Use optional chaining so a missing
  //       branch gives undefined instead of throwing.
  return undefined;
}

// Returns a negative number, 0, or a positive number (like a comparator).
function compareValues(a, b) {
  // TODO: if a and b are both missing (undefined / null) return 0. If only a is missing return 1.
  //       If only b is missing return -1 (missing values go last).
  // TODO: Date objects: compare a.getTime() and b.getTime().
  // TODO: numbers: a - b. Strings: a.localeCompare(b).
  return 0;
}

function sortBy(items, rules) {
  // TODO: copy the array first ([...items]), sort never touches the original.
  // TODO: in the comparator, loop over the rules in order. Missing values must stay last even when dir is "desc",
  //       so only flip the sign for values that exist.
  // TODO: return the first non zero result, or 0 when every rule ties (keeps it stable).
  return [...items];
}

// ---------- demo (do not change) ----------
const people = [
  { id: 1, name: "Carol", age: 30, address: { city: "Oslo" } },
  { id: 2, name: "alice", age: 25, address: { city: "Rome" } },
  { id: 3, name: "Bob", age: 30, address: { city: "Athens" } },
  { id: 4, name: "Dave", address: { city: "Oslo" } },
  { id: 5, name: "Eve", age: 25, address: { city: "Lima" } },
];
const ids = (list) => JSON.stringify(list.map((p) => p.id));
console.log("1. age asc (expect [2,5,1,3,4]):", ids(sortBy(people, [{ key: "age" }])));
console.log("2. age desc (expect [1,3,2,5,4]):", ids(sortBy(people, [{ key: "age", dir: "desc" }])));
console.log("3. age desc, name asc (expect [3,1,2,5,4]):", ids(sortBy(people, [{ key: "age", dir: "desc" }, { key: "name" }])));
console.log("4. name asc (expect [2,3,1,4,5]):", ids(sortBy(people, [{ key: "name" }])));
console.log("5. city asc, id desc (expect [3,5,4,1,2]):", ids(sortBy(people, [{ key: "address.city" }, { key: "id", dir: "desc" }])));
console.log("6. no rules (expect [1,2,3,4,5]):", ids(sortBy(people, [])));
