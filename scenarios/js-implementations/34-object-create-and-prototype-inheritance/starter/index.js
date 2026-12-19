// Implement myCreate and inherit, then run and read the labelled output.

function myCreate(proto) {
  // TODO: return a new empty object whose prototype is `proto` (null allowed)
  return undefined;
}

function inherit(Child, Parent) {
  // TODO: Child.prototype inherits from Parent.prototype (not the same object)
  // TODO: restore Child.prototype.constructor = Child
}

// ---- setup (do not change) ----
function Animal(name) {
  this.name = name;
}
Animal.prototype.speak = function () {
  return this.name + " makes a sound";
};

function Dog(name) {
  Animal.call(this, name);
}
inherit(Dog, Animal);
Dog.prototype.speak = function () {
  return Animal.prototype.speak.call(this) + ": woof";
};

// ---- demo (do not change) ----
const rex = new Dog("Rex");
console.log("1. instanceof Animal:", rex instanceof Animal);
console.log("2. speak:", rex.speak && rex.speak());
console.log("3. constructor is Dog:", rex.constructor === Dog);
const proto = { hello: () => "hi" };
const child = myCreate(proto);
console.log("4. myCreate prototype:", child && Object.getPrototypeOf(child) === proto);
