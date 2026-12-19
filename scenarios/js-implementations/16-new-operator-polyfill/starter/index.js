/**
 * Implement myNew(Constructor, ...args) so that it behaves like `new Constructor(...args)`.
 * Read question.md for the rules. The demo at the bottom prints results.
 */

function myNew(Constructor, ...args) {
  // TODO: throw a TypeError if Constructor is not a function or has no prototype (arrow function).
  // TODO: create an object linked to Constructor.prototype (Object.create).
  // TODO: run the constructor with this = that object.
  // TODO: if the constructor returned an object / function, return it. Otherwise return the new object.
}

// ---------- demo (do not change) ----------
function main() {
  function Person(name) {
    this.name = name;
  }
  Person.prototype.hello = function () {
    return "Hi " + this.name;
  };

  const ana = myNew(Person, "Ana");
  console.log("1. properties (expect Ana):", ana?.name);
  console.log("2. prototype method (expect Hi Ana):", ana?.hello());
  console.log("3. instanceof (expect true):", ana instanceof Person);

  function ReturnsObject() {
    this.ignored = true;
    return { custom: true };
  }
  console.log("4. object result wins (expect { custom: true }):", myNew(ReturnsObject));

  function ReturnsPrimitive() {
    this.kept = true;
    return 42;
  }
  console.log("5. primitive result ignored (expect kept: true):", myNew(ReturnsPrimitive));

  try {
    myNew(() => {});
    console.log("6. no error thrown (expect a TypeError)");
  } catch (error) {
    console.log("6. arrow function (expect TypeError):", error.name);
  }
}

try {
  main();
} catch (error) {
  console.log("Not working yet:", error.message);
}
