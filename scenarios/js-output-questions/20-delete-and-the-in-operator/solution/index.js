/**
 * WHAT:  How "in" and "delete" treat own keys, inherited keys, undefined and arrays.
 * WHY:   Checking if a key exists is everyday work and has several wrong answers.
 * HOW:
 *   1. Compare in, hasOwn and a plain undefined check.
 *   2. Delete own and inherited properties.
 *   3. Delete an array item and look at the hole.
 * EDGE CASES: non-configurable properties, in on arrays.
 */

const obj = { a: 1, b: undefined };

// STEP 1: in checks the KEY, even when the value is undefined.
// Analogy: "is it on the menu?", not "is it available?".
console.log("1. 'b' in obj:", "b" in obj, "| value is undefined:", obj.b === undefined);
console.log("2. 'c' in obj:", "c" in obj);

// STEP 2: in includes the prototype chain. hasOwn does not.
// COMMON MISTAKE: using "in" when you only want own keys.
console.log("3. 'toString' in obj:", "toString" in obj);
console.log("4. hasOwn toString:", Object.hasOwn(obj, "toString"));

// STEP 3: delete removes own properties and returns true.
console.log("5. delete obj.a:", delete obj.a, "| 'a' in obj:", "a" in obj);
console.log("6. delete missing key:", delete obj.nothing);

// STEP 4: an inherited property cannot be deleted from the child.
const child = Object.create({ inherited: "from parent" });
delete child.inherited;
console.log("7. still there:", child.inherited);

// STEP 5: delete on an array leaves a hole. The length stays the same.
const arr = [1, 2, 3];
delete arr[1];
console.log("8. array:", arr.join(","), "| length:", arr.length, "| 1 in arr:", 1 in arr);

// STEP 6: in on arrays checks indexes, not values.
// INTERVIEW TIP: use arr.includes(value) to look for a value.
console.log("9. in on arrays:", 3 in [10, 20, 30], 2 in [10, 20, 30]);

// STEP 7: non-configurable properties cannot be deleted (sloppy mode returns false).
const locked = {};
Object.defineProperty(locked, "id", { value: 1, configurable: false });
console.log("10. delete locked.id:", delete locked.id, "| id:", locked.id);
