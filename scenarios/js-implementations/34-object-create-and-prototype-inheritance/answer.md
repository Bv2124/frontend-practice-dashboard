# Object.create and prototype inheritance

**Every JavaScript object has a hidden link (`[[Prototype]]`) to another object, and property lookups follow that chain.** `Object.create(proto)` makes an object with a chosen prototype, and classic inheritance is built from it.

## Analogy
A **chain of reference books**: you look a word up in your own notebook first; if it is not there you ask the next book on the shelf, and so on until the last one. `Dog` writes its own notes, but falls back to `Animal`'s book.

## Key points
- `Object.create(proto)`: new object, prototype = `proto`. `Object.create(null)` has NO prototype (a clean dictionary, no `toString`).
- Polyfill: a temporary constructor `function F() {}`, `F.prototype = proto`, `return new F()`.
- Inheritance recipe (constructor functions):
  1. `Animal.call(this, name)` inside `Dog` copies own properties (parent constructor).
  2. `Dog.prototype = Object.create(Animal.prototype)` links methods.
  3. Restore `Dog.prototype.constructor = Dog`.
- Never write `Dog.prototype = Animal.prototype`: both would share one object and adding a Dog method would pollute Animal.
- Lookup is **live**: methods added to `Animal.prototype` later appear on existing dogs.
- Own properties (`Object.hasOwn`) sit on the instance. Shared methods sit on the prototype, so one function is shared by every instance (memory efficient).
- `class Dog extends Animal` is syntax sugar for exactly this wiring, plus `super(...)` for the parent constructor and `super.speak()` for parent methods.
- Use `Object.getPrototypeOf(obj)` instead of `obj.__proto__`.

## What to say in the interview
"Objects delegate to their prototype. `Object.create(proto)` creates an object that delegates to `proto`. For constructor inheritance I call the parent constructor with `Parent.call(this)`, set `Child.prototype = Object.create(Parent.prototype)` and fix `constructor`. `class extends` does the same behind the scenes. Methods live on the prototype so they are shared, and lookups walk the chain until `null`."

## Common mistakes
- `Child.prototype = Parent.prototype` (shared object, not inheritance).
- `Child.prototype = new Parent()` (runs the parent constructor too early and copies instance state onto the prototype).
- Forgetting `Parent.call(this, ...)`, so own properties are never set.
- Forgetting to restore `constructor`.
- Using arrow functions as prototype methods (they ignore `this`).

## Common follow-up questions
- Explain `instanceof` in terms of the prototype chain.
- What is the difference between `Object.create(proto)` and `new Constructor()`?
- Why is `Object.setPrototypeOf` slow, and how do classes avoid it?
