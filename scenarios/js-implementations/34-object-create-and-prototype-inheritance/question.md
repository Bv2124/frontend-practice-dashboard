# Object.create and prototype inheritance

Before `class` syntax, JavaScript inheritance was built by hand with prototypes. Show that you understand what `class ... extends` does under the hood.

## Part 1: `myCreate(proto)`
Write a polyfill of `Object.create(proto)` (single argument): it returns a new empty object whose prototype is `proto`. `myCreate(null)` must be supported like `Object.create(null)`.

## Part 2: `inherit(Child, Parent)`
Write `inherit(Child, Parent)` that wires up **constructor function** inheritance:
- `Child.prototype` must inherit from `Parent.prototype` (but must NOT be the same object).
- `Child.prototype.constructor` must be `Child`.
- `Child.prototype` gets no extra enumerable keys from the wiring.

Then use it with this setup (already in the file):

```js
function Animal(name) { this.name = name; }
Animal.prototype.speak = function () { return this.name + " makes a sound"; };

function Dog(name) { Animal.call(this, name); }    // call the parent constructor
inherit(Dog, Animal);
Dog.prototype.speak = function () {                // override and call "super"
  return Animal.prototype.speak.call(this) + ": woof";
};
```

## Examples

| Code | Result |
|---|---|
| `new Dog("Rex") instanceof Animal` | `true` |
| `new Dog("Rex").speak()` | `"Rex makes a sound: woof"` |
| `new Dog("Rex").constructor === Dog` | `true` |
| `Object.getPrototypeOf(myCreate(p)) === p` | `true` |
| `Object.hasOwn(new Dog("Rex"), "speak")` | `false` (method is on the prototype) |
| `Animal.prototype.fly` added later | `new Dog("x").fly` is also available (live link) |
