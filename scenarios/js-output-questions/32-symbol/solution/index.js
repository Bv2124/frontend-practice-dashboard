/**
 * WHAT:  Shows symbol uniqueness, the global registry and hidden symbol keys.
 * WHY:   Tests your knowledge of primitives, property enumeration and iterators.
 * HOW:
 *   1. Symbol() always returns a new unique value.
 *   2. Symbol.for() looks up a global registry by key.
 *   3. Symbol keys are skipped by the usual enumeration and JSON tools.
 * EDGE CASES: implicit string conversion throws, well-known symbols.
 */

// STEP 1: uniqueness. The description is only a label for debugging.
// COMMON MISTAKE: assuming same text means same symbol.
console.log("1.", Symbol("id") === Symbol("id"));

// STEP 2: the global registry returns the SAME symbol for the same key.
console.log("2.", Symbol.for("app") === Symbol.for("app"));

// STEP 3: use a symbol as a hidden property key.
const id = Symbol("id");
const user = { name: "Ada", [id]: 123 };

// Object.keys and JSON.stringify skip symbol keys.
console.log("3.", Object.keys(user));
console.log("4.", JSON.stringify(user));

// The value is still reachable if you hold the symbol.
console.log("5.", user[id]);
console.log("6.", Object.getOwnPropertySymbols(user).length);

// STEP 4: inspecting a symbol.
console.log("7.", id.toString(), id.description);
console.log("8.", typeof id);

// STEP 5: the symbol itself is listed by getOwnPropertySymbols.
// (Printing the whole object is avoided: its format differs between Node versions.)
console.log("9.", Object.getOwnPropertySymbols(user));

// STEP 6: implicit conversion to a string throws a TypeError.
// INTERVIEW TIP: use String(sym) or sym.description instead.
try {
  console.log(id + "");
} catch (error) {
  console.log("10.", error.constructor.name);
}

// STEP 7: well-known symbols. Symbol.iterator makes an object work with spread.
const iterable = {
  *[Symbol.iterator]() {
    yield 1;
    yield 2;
  },
};
console.log("11.", [...iterable]);
