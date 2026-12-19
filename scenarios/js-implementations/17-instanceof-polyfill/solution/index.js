/**
 * WHAT:  myInstanceOf(object, Constructor) gives the same answer as `object instanceof Constructor`.
 * WHY:   Tests your mental model of prototypes: `prototype` vs the prototype chain.
 * HOW:
 *   1. Validate: Constructor must be a function with an object `prototype`.
 *   2. A custom static Symbol.hasInstance takes over (like the real operator).
 *   3. Primitives are never instances.
 *   4. Walk up the chain with Object.getPrototypeOf until we find Constructor.prototype or hit null.
 * EDGE CASES: primitives, null prototype, custom hasInstance, arrow functions, changed prototypes.
 * COMPLEXITY: O(d) time, d = depth of the prototype chain. O(1) space.
 */
import assert from "node:assert";

function myInstanceOf(object, Constructor) {
  // STEP 1: the right side must be callable.
  if (typeof Constructor !== "function") {
    throw new TypeError("Right-hand side of 'instanceof' is not callable");
  }

  // STEP 2: a class may define its own static [Symbol.hasInstance]. Honour it.
  // The built in default lives on Function.prototype, we skip it and do the walk ourselves.
  const custom = Constructor[Symbol.hasInstance];
  if (custom !== undefined && custom !== Function.prototype[Symbol.hasInstance]) {
    return Boolean(custom.call(Constructor, object));
  }

  // STEP 3: primitives (and null) are never instances.
  // COMMON MISTAKE: Object.getPrototypeOf(5) works, so without this check you may return true.
  if (object === null || (typeof object !== "object" && typeof object !== "function")) {
    return false;
  }

  // STEP 4: `prototype` must be an object. Arrow functions have none.
  const target = Constructor.prototype;
  if (target === null || (typeof target !== "object" && typeof target !== "function")) {
    throw new TypeError("Function has non-object prototype in instanceof check");
  }

  // STEP 5: climb the family tree until we find the target or run out of ancestors.
  // INTERVIEW TIP: this loop is the whole algorithm. Everything above is validation.
  let current = Object.getPrototypeOf(object);
  while (current !== null) {
    if (current === target) return true;
    current = Object.getPrototypeOf(current);
  }
  return false;
}

// ---------- checks (throw if the implementation is wrong) ----------
function main() {
  class Animal {}
  class Dog extends Animal {}
  const dog = new Dog();

  const cases = [
    ["1. array of Array", [], Array],
    ["2. array of Object", [], Object],
    ["3. object of Array", {}, Array],
    ["4. number primitive of Number", 5, Number],
    ["5. dog of Dog", dog, Dog],
    ["6. dog of Animal (inherited)", dog, Animal],
    ["7. dog of Object", dog, Object],
    ["8. animal of Dog", new Animal(), Dog],
    ["9. null prototype object", Object.create(null), Object],
    ["10. null", null, Object],
    ["11. undefined", undefined, Object],
    ["12. function of Function", () => {}, Function],
    ["13. function of Object", function () {}, Object],
    ["14. Date", new Date(), Date],
    ["15. Map of Set", new Map(), Set],
    ["16. string primitive", "text", String],
    ["17. boxed string", new String("text"), String],
    ["18. Object.create(Dog.prototype)", Object.create(Dog.prototype), Dog],
  ];

  // Every answer must match the real operator.
  for (const [label, value, Ctor] of cases) {
    const ours = myInstanceOf(value, Ctor);
    console.log(`${label}:`, ours);
    assert.strictEqual(ours, value instanceof Ctor, label);
  }

  // Changing F.prototype later changes the answer, for old and new objects.
  function Old() {}
  const before = new Old();
  Old.prototype = {};
  assert.strictEqual(myInstanceOf(before, Old), false);
  assert.strictEqual(myInstanceOf(new Old(), Old), true);
  assert.strictEqual(before instanceof Old, false);

  // Custom Symbol.hasInstance.
  class Even {
    static [Symbol.hasInstance](value) {
      return typeof value === "number" && value % 2 === 0;
    }
  }
  console.log("19. custom hasInstance:", myInstanceOf(4, Even), myInstanceOf(3, Even));
  assert.strictEqual(myInstanceOf(4, Even), true);
  assert.strictEqual(myInstanceOf(3, Even), false);
  assert.strictEqual(4 instanceof Even, true);

  // Errors.
  assert.throws(() => myInstanceOf({}, () => {}), TypeError);
  assert.throws(() => myInstanceOf({}, {}), TypeError);
  assert.throws(() => myInstanceOf({}, 5), TypeError);
  assert.throws(() => {
    return {} instanceof (() => {});
  }, TypeError);
  console.log("20. invalid right side throws TypeError: true");
}

main();
console.log("All instanceof checks passed");
