/**
 * WHAT:  Lists the values JSON.stringify drops, changes or refuses.
 * WHY:   Interviewers ask this when talking about deep cloning and APIs.
 * HOW:
 *   1. Each value is converted by JSON rules (or its toJSON method).
 *   2. Unsupported values are omitted (objects) or become null (arrays).
 *   3. Circular structures and BigInt throw.
 * EDGE CASES: top-level undefined, key order, replacer arrays.
 */

// STEP 1: one object with many "problem" values.
// A fixed UTC date keeps the output identical on every machine.
const data = {
  a: undefined,
  b: () => 1,
  c: Symbol("s"),
  d: NaN,
  e: Infinity,
  f: null,
  g: new Date(Date.UTC(2020, 0, 2, 3, 4, 5)),
  h: [undefined, () => 1, Symbol("x")],
  i: new Map([[1, 2]]),
  j: new Set([1]),
  k: -0,
};
// a, b, c are omitted. d, e become null. g uses Date.toJSON (ISO string).
// h turns every unsupported item into null. i and j become {}. k becomes 0.
// COMMON MISTAKE: expecting a, b and c to appear as null or undefined.
console.log("1.", JSON.stringify(data));

// STEP 2: top-level unsupported values give `undefined`, not a string.
console.log("2.", JSON.stringify(undefined), JSON.stringify(() => 1));

// STEP 3: primitives are fine. Strings get their quotes.
console.log("3.", JSON.stringify("hi"), JSON.stringify(null), JSON.stringify(42));

// STEP 4: circular references throw a TypeError.
const circular = {};
circular.self = circular;
try {
  JSON.stringify(circular);
} catch (error) {
  console.log("4.", error.constructor.name);
}

// STEP 5: BigInt is not supported either.
try {
  JSON.stringify({ n: 1n });
} catch (error) {
  console.log("5.", error.constructor.name);
}

// STEP 6: toJSON lets an object choose its own JSON form (Date does this).
console.log("6.", JSON.stringify({ toJSON: () => ({ custom: true }) }));

// STEP 7: the third argument pretty prints with the given indentation.
console.log("7.", JSON.stringify({ a: 1, b: [1, 2] }, null, 2));

// STEP 8: a replacer array keeps only the listed keys.
console.log("8.", JSON.stringify({ a: 1, b: 2, c: 3 }, ["a", "c"]));

// STEP 9: a Date does not come back as a Date after parsing.
// INTERVIEW TIP: mention structuredClone as the better deep clone.
console.log("9.", JSON.parse(JSON.stringify({ d: new Date(0) })).d.constructor.name);

// STEP 10: integer-like keys are ordered first, then insertion order.
console.log("10.", JSON.stringify({ b: 1, a: 2, 1: "x" }));
