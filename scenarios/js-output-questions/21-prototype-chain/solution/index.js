/**
 * WHAT:  Classic constructor + prototype inheritance and how lookups walk the chain.
 * WHY:   Classes are sugar over prototypes; interviewers want to see you know the real thing.
 * HOW:
 *   1. Build Animal and Dog with prototypes.
 *   2. Call methods and see which one is found first.
 *   3. Walk the chain by hand and test shadowing.
 * EDGE CASES: live prototypes, own vs inherited, shadowing and delete.
 */

// STEP 1: parent constructor and a shared method on its prototype.
function Animal(name) {
  this.name = name;
}
Animal.prototype.speak = function () {
  return this.name + " makes a sound";
};
Animal.prototype.legs = 4;

// STEP 2: child constructor. Call the parent to set up own fields.
function Dog(name) {
  Animal.call(this, name);
}
// Link Dog.prototype -> Animal.prototype (inherit), then restore constructor.
// COMMON MISTAKE: Dog.prototype = Animal.prototype (that shares the same object).
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;
Dog.prototype.speak = function () {
  return this.name + " barks";
};

const rex = new Dog("Rex");

// STEP 3: the closest speak wins. The parent's is still reachable.
console.log("1. rex.speak():", rex.speak());
console.log("2. parent speak:", Animal.prototype.speak.call(rex));

// STEP 4: own vs inherited properties.
console.log("3. own name:", Object.hasOwn(rex, "name"), "| own speak:", Object.hasOwn(rex, "speak"));
console.log("4. legs from Animal.prototype:", rex.legs);

// STEP 5: prototypes are live. A later change is visible to old instances.
// Analogy: the principal changes a rule and every student hears it.
Animal.prototype.legs = 3;
console.log("5. after change:", rex.legs, "| missing key:", rex.wings);

// STEP 6: walk the chain by hand.
const labels = new Map([
  [Dog.prototype, "Dog.prototype"],
  [Animal.prototype, "Animal.prototype"],
  [Object.prototype, "Object.prototype"],
]);
const chain = ["rex"];
for (let p = Object.getPrototypeOf(rex); p !== null; p = Object.getPrototypeOf(p)) {
  chain.push(labels.get(p));
}
console.log("6. chain:", chain.join(" -> "), "-> null");

// STEP 7: an own property shadows the prototype. delete reveals it again.
// INTERVIEW TIP: writing never changes the prototype, it creates an own property.
rex.speak = () => "own function";
console.log("7. shadowed:", rex.speak());
delete rex.speak;
console.log("8. after delete:", rex.speak(), "|", rex instanceof Animal);
