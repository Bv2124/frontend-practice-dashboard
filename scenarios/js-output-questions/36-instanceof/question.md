# instanceof

What does this program print? Write your prediction first, then press **Run**.

```js
class Animal {}
class Dog extends Animal {}
const d = new Dog();
console.log("1.", d instanceof Dog, d instanceof Animal, d instanceof Object);

console.log("2.", [] instanceof Array, [] instanceof Object, typeof []);

console.log("3.", "text" instanceof String, new String("text") instanceof String);

console.log("4.", (() => {}) instanceof Function, Function instanceof Object, Object instanceof Function);

console.log("5.", Object.create(null) instanceof Object);

function Cat() {}
const cat = new Cat();
Cat.prototype = {};
console.log("6.", cat instanceof Cat);

class Even {
  static [Symbol.hasInstance](n) {
    return n % 2 === 0;
  }
}
console.log("7.", 4 instanceof Even, 3 instanceof Even);

console.log("8.", null instanceof Object);
try {
  ({}) instanceof 5;
} catch (error) {
  console.log("9.", error.constructor.name);
}
```

For each line, say which prototype chain is being searched.
