/**
 * WHAT:  Shows that spread makes a shallow copy and how to deep copy safely.
 * WHY:   A very common bug source in state updates and in "I copied it, why did it change?".
 * HOW:
 *   1. Copy an object with spread and change top level and nested fields.
 *   2. Look at the original.
 *   3. Compare with structuredClone and an immutable nested update.
 * EDGE CASES: arrays of objects, JSON clone losing values.
 */

const original = {
  name: "Ada",
  address: { city: "Paris" },
  tags: ["a"],
};

// STEP 1: spread copies the first level only.
// Analogy: photocopying the index page, not the pages inside.
const copy = { ...original };
copy.name = "Bob";
copy.address.city = "Rome";
copy.tags.push("b");

// STEP 2: primitives are separate, nested values are shared.
// COMMON MISTAKE: expecting the original to be untouched.
console.log("1. name:", original.name);
console.log("2. city:", original.address.city);
console.log("3. tags:", original.tags.join(","));
console.log("4. same address object?", copy.address === original.address);

// STEP 3: arrays are the same story.
const people = [{ age: 20 }];
const people2 = [...people];
people2[0].age = 99;
console.log("5. array of objects:", people[0].age);

// STEP 4: structuredClone makes a real deep copy.
const deep = structuredClone(original);
deep.address.city = "Oslo";
console.log("6. after deep clone edit:", original.address.city, "| deep:", deep.address.city);

// STEP 5: immutable update. Spread every level you change.
// INTERVIEW TIP: this is exactly what a React reducer does.
const updated = { ...original, address: { ...original.address, city: "Berlin" } };
console.log("7. updated:", updated.address.city, "| original:", original.address.city);
console.log("8. tags still shared?", updated.tags === original.tags);

// STEP 6: JSON cloning is deep but lossy.
const lossy = JSON.parse(JSON.stringify({ keep: 1, drop: undefined, fn() {}, date: new Date(0) }));
console.log("9. JSON clone:", Object.keys(lossy).join(","), "|", typeof lossy.date);
