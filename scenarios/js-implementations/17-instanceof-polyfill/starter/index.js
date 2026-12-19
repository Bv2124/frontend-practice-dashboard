/**
 * Implement myInstanceOf(object, Constructor) so that it matches `object instanceof Constructor`.
 * Do not use the real instanceof inside. Read question.md for the rules.
 */

function myInstanceOf(object, Constructor) {
  // TODO: throw a TypeError if Constructor is not a function, or its prototype is not an object.
  // TODO: respect a custom static Symbol.hasInstance if the class defines one.
  // TODO: primitives (and null) return false.
  // TODO: walk the chain with Object.getPrototypeOf until you meet Constructor.prototype or reach null.
}

// ---------- demo (do not change) ----------
function main() {
  class Animal {}
  class Dog extends Animal {}
  const dog = new Dog();

  console.log("1. array of Array (expect true):", myInstanceOf([], Array));
  console.log("2. array of Object (expect true):", myInstanceOf([], Object));
  console.log("3. object of Array (expect false):", myInstanceOf({}, Array));
  console.log("4. primitive (expect false):", myInstanceOf(5, Number));
  console.log("5. dog of Animal (expect true):", myInstanceOf(dog, Animal));
  console.log("6. animal of Dog (expect false):", myInstanceOf(new Animal(), Dog));
  console.log("7. null prototype (expect false):", myInstanceOf(Object.create(null), Object));

  try {
    myInstanceOf({}, () => {});
    console.log("8. no error thrown (expect a TypeError)");
  } catch (error) {
    console.log("8. arrow function (expect TypeError):", error.name);
  }
}

try {
  main();
} catch (error) {
  console.log("Not working yet:", error.message);
}
