// TODO: write your prediction first, as comments, before you press Run.
// Prediction:

function Person(name) {
  console.log("A. this is a Person:", this instanceof Person);
  this.name = name;
}
Person.prototype.hello = function () {
  return "hi " + this.name;
};

const p = new Person("Ada");
console.log("1.", p.hello(), Object.getPrototypeOf(p) === Person.prototype);

function ReturnsObject() {
  this.a = 1;
  return { b: 2 };
}
console.log("2.", new ReturnsObject());

function ReturnsPrimitive() {
  this.a = 1;
  return 42;
}
console.log("3.", new ReturnsPrimitive());

function Strict() {
  "use strict";
  this.x = 1;
}
try {
  Strict();
} catch (error) {
  console.log("4.", error.constructor.name);
}

function myNew(Ctor, ...args) {
  const obj = Object.create(Ctor.prototype);
  const result = Ctor.apply(obj, args);
  const isObject = result !== null && (typeof result === "object" || typeof result === "function");
  return isObject ? result : obj;
}
const q = myNew(Person, "Bob");
console.log("5.", q, Object.getPrototypeOf(q) === Person.prototype, q.hello());
