/**
 * WHAT:  Getters and setters in object literals and classes.
 * WHY:   Tests if you understand accessor properties versus plain data properties.
 * HOW:
 *   1. Define a computed fullName with get and set.
 *   2. Look at keys, JSON and the property descriptor.
 *   3. Compare with a class and with a getter-only property.
 * EDGE CASES: getter-only writes, validation in a setter.
 */

// STEP 1: an object literal with an accessor property.
const user = {
  first: "Ada",
  last: "Lovelace",
  get fullName() {
    return this.first + " " + this.last;
  },
  set fullName(value) {
    const [first, last] = value.split(" ");
    this.first = first;
    this.last = last;
  },
};

console.log("1. get:", user.fullName);
user.fullName = "Grace Hopper";
console.log("2. after set:", user.first, "|", user.last);

// STEP 2: the accessor is an own, enumerable property of a literal.
console.log("3. keys:", Object.keys(user).join(","));
console.log("4. JSON:", JSON.stringify(user));

// STEP 3: a descriptor has get/set instead of value.
// Analogy: a vending machine button, not a shelf.
console.log("5. descriptor:", Object.keys(Object.getOwnPropertyDescriptor(user, "fullName")).join(","));

// STEP 4: a getter-only property ignores writes in sloppy mode.
// COMMON MISTAKE: assigning to it and expecting a change (or an error).
const readOnly = {
  get id() {
    return 42;
  },
};
readOnly.id = 7;
console.log("6. getter only:", readOnly.id);

// STEP 5: in a class, accessors live on the prototype and can validate.
class Temperature {
  #celsius = 0;
  get fahrenheit() {
    return (this.#celsius * 9) / 5 + 32;
  }
  set fahrenheit(value) {
    if (typeof value !== "number") throw new TypeError("number expected");
    this.#celsius = ((value - 32) * 5) / 9;
  }
  get celsius() {
    return this.#celsius;
  }
  // Code inside a class body is strict, so a write to a getter-only property throws here.
  forceCelsius(value) {
    this.celsius = value;
  }
}

const temp = new Temperature();
temp.fahrenheit = 212;
console.log("7. celsius:", temp.celsius, "| fahrenheit:", temp.fahrenheit);
console.log("8. own keys:", Object.keys(temp).length, "| on prototype:", "fahrenheit" in temp);

// STEP 6: setters are a good place for validation.
// INTERVIEW TIP: a getter-only write is ignored in sloppy code but throws in strict code (class bodies).
try {
  temp.fahrenheit = "hot";
} catch (e) {
  console.log("9.", e.name + ":", e.message);
}
try {
  temp.forceCelsius(5);
} catch (e) {
  console.log("10.", e.name + ":", e.message);
}
