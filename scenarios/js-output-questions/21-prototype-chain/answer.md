# Prototype chain

**Every object has an internal link to another object (its prototype). When a property is not found on the object, JavaScript looks it up along that chain until it reaches `null`.**
Reads walk the chain; writes always go on the object itself.

## Analogy
Asking a student a question: if they do not know, they **ask their teacher, who asks the principal**, and so on. If nobody knows, the answer is `undefined`.

## Output
```
1. rex.speak(): Rex barks
2. parent speak: Rex makes a sound
3. own name: true | own speak: false
4. legs from Animal.prototype: 4
5. after change: 3 | missing key: undefined
6. chain: rex -> Dog.prototype -> Animal.prototype -> Object.prototype -> null
7. shadowed: own function
8. after delete: Rex barks | true
```

## Key points
- `new Dog()` creates an object whose prototype is `Dog.prototype`.
- `Dog.prototype = Object.create(Animal.prototype)` links `Dog.prototype` to `Animal.prototype`, which is linked to `Object.prototype`, then `null`.
- A method found first wins (shadowing): `Dog.prototype.speak` hides `Animal.prototype.speak`.
- The parent version is still reachable: `Animal.prototype.speak.call(rex)`.
- Prototypes are live. A method added later to `Animal.prototype` is instantly visible to existing instances.
- `hasOwnProperty` / `Object.hasOwn` tells own properties apart from inherited ones; `instanceof` walks the chain.
- Assigning `rex.speak = ...` creates an own property that shadows the inherited one; deleting it reveals the inherited one again.

## What to say in the interview
"Property reads walk the prototype chain: first the object, then its prototype, up to Object.prototype and null. Methods defined on a prototype are shared by all instances, and an own property or a closer prototype shadows the farther one. Classes are syntax on top of this same mechanism."

## Common mistakes
- Assigning `Dog.prototype = Animal.prototype` (shares and mutates the parent instead of inheriting).
- Forgetting to reset `constructor` after replacing a prototype.
- Thinking that writing to an inherited property changes the prototype (it creates an own property).

## Common follow-up questions
- What does `new` do step by step?
- How does `class ... extends` map to this code?
- What is the difference between `__proto__` and `prototype`?
