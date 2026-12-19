/**
 * WHAT:  myNew(Constructor, ...args) does what `new Constructor(...args)` does.
 * WHY:   Tests prototypes, `this` and what `new` really does behind the scenes.
 * HOW:
 *   1. Check that Constructor can be used with `new`.
 *   2. Create an empty object linked to Constructor.prototype.
 *   3. Run the constructor with `this` = that object.
 *   4. If the constructor returned an object or function use it, otherwise return the new object.
 * EDGE CASES: object return value, primitive return value, no prototype, non constructors.
 * COMPLEXITY: O(1) plus the cost of the constructor.
 */
import assert from "node:assert";

function myNew(Constructor, ...args) {
  // STEP 1: arrow functions and methods have no `prototype`, so they cannot be constructors.
  if (typeof Constructor !== "function" || !Constructor.prototype) {
    throw new TypeError(`${String(Constructor)} is not a constructor`);
  }

  // STEP 2: create the object and link its prototype. (Analogy: stamp the cookie shape.)
  // If `prototype` was replaced by a primitive, fall back to Object.prototype like the engine does.
  const proto = typeof Constructor.prototype === "object" || typeof Constructor.prototype === "function"
    ? Constructor.prototype
    : Object.prototype;
  const instance = Object.create(proto);

  // STEP 3: run the constructor body with `this` = the new object.
  const result = Constructor.apply(instance, args);

  // STEP 4: an explicit object / function result replaces the instance.
  // COMMON MISTAKE: `typeof null === "object"`, so exclude null.
  const isObjectResult = result !== null && (typeof result === "object" || typeof result === "function");
  // INTERVIEW TIP: primitive return values are silently ignored by `new`.
  return isObjectResult ? result : instance;
}

// ---------- checks (throw if the implementation is wrong) ----------
function main() {
  function Person(name, age) {
    this.name = name;
    this.age = age;
  }
  Person.prototype.hello = function () {
    return "Hi " + this.name;
  };

  const ana = myNew(Person, "Ana", 30);
  console.log("1. properties:", ana.name, ana.age);
  assert.strictEqual(ana.name, "Ana");
  assert.strictEqual(ana.age, 30);

  console.log("2. prototype method:", ana.hello());
  assert.strictEqual(ana.hello(), "Hi Ana");
  assert.strictEqual(Object.getPrototypeOf(ana), Person.prototype);

  console.log("3. instanceof:", ana instanceof Person);
  assert.ok(ana instanceof Person);
  assert.strictEqual(ana.constructor, Person);
  assert.deepStrictEqual(Object.keys(ana), ["name", "age"], "only own properties are set");

  // Same result as the real operator.
  const real = new Person("Ana", 30);
  assert.deepStrictEqual(ana, real);

  function ReturnsObject() {
    this.ignored = true;
    return { custom: true };
  }
  const objectResult = myNew(ReturnsObject);
  console.log("4. object result wins:", objectResult);
  assert.deepStrictEqual(objectResult, { custom: true });
  assert.deepStrictEqual(objectResult, new ReturnsObject());

  function ReturnsFunction() {
    return function inner() {};
  }
  assert.strictEqual(typeof myNew(ReturnsFunction), "function");

  function ReturnsPrimitive() {
    this.kept = true;
    return 42;
  }
  const primitiveResult = myNew(ReturnsPrimitive);
  console.log("5. primitive result ignored:", primitiveResult);
  assert.strictEqual(primitiveResult.kept, true);

  function ReturnsNull() {
    this.kept = true;
    return null;
  }
  assert.strictEqual(myNew(ReturnsNull).kept, true);

  // Prototype chains: inheritance with constructor functions.
  function Student(name) {
    Person.call(this, name, 20);
  }
  Student.prototype = Object.create(Person.prototype);
  Student.prototype.constructor = Student;
  const student = myNew(Student, "Raj");
  console.log("6. inheritance:", student.hello(), student instanceof Person);
  assert.strictEqual(student.hello(), "Hi Raj");
  assert.ok(student instanceof Student && student instanceof Person);

  // Prototype replaced by a primitive: falls back to Object.prototype.
  function Odd() {}
  Odd.prototype = 5;
  const odd = myNew(Odd);
  assert.strictEqual(Object.getPrototypeOf(odd), Object.prototype);
  assert.strictEqual(Object.getPrototypeOf(new Odd()), Object.prototype);

  // Non constructors throw a TypeError.
  for (const bad of [() => {}, 42, null, {}, ({ method() {} }).method]) {
    assert.throws(() => myNew(bad), TypeError);
  }
  console.log("7. non constructors throw TypeError: true");
}

main();
console.log("All new operator checks passed");
