# Prototype chain

What does this program print? Write your prediction first, then press **Run**.

```js
function Animal(name) {
  this.name = name;
}
Animal.prototype.speak = function () {
  return this.name + " makes a sound";
};
Animal.prototype.legs = 4;

function Dog(name) {
  Animal.call(this, name);
}
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;
Dog.prototype.speak = function () {
  return this.name + " barks";
};

const rex = new Dog("Rex");

console.log("1. rex.speak():", rex.speak());
console.log("2. parent speak:", Animal.prototype.speak.call(rex));

console.log("3. own name:", Object.hasOwn(rex, "name"), "| own speak:", Object.hasOwn(rex, "speak"));
console.log("4. legs from Animal.prototype:", rex.legs);

Animal.prototype.legs = 3;
console.log("5. after change:", rex.legs, "| missing key:", rex.wings);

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

rex.speak = () => "own function";
console.log("7. shadowed:", rex.speak());
delete rex.speak;
console.log("8. after delete:", rex.speak(), "|", rex instanceof Animal);
```

Predict each line, then draw the chain from `rex` up to `null`. Explain what happens when a property is not found.
