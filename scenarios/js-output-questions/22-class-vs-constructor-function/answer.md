# class vs constructor function

**A `class` is mostly syntax over constructor functions and prototypes, but with stricter rules: it must be called with `new`, it is not hoisted for use, its methods are non-enumerable, and its body is always in strict mode.**

## Analogy
A constructor function is a **loose recipe card** anyone can misuse. A class is the **same recipe in a locked cookbook**: stricter rules and more guard rails, but the same cooking underneath.

## Output
```
1. typeof: function function
2. same result: hi Ada | hi Ada
3. function without new: undefined | leaked: Leak
4. TypeError: Class constructor PersonClass cannot be invoked without 'new'
5. hoisted function: function
6. ReferenceError: Cannot access 'LaterClass' before initialization
7. for...in: name,hello | name
8. TypeError: Cannot read properties of undefined (reading 'name')
9. private: undefined hidden
```

## Key points
- `typeof` a class is `"function"`; methods live on `Class.prototype` just like before.
- Calling a class without `new` throws `TypeError`. A constructor function called without `new` runs as a normal function (and may leak onto the global object in sloppy mode).
- Classes are in the temporal dead zone before their declaration; function declarations are fully hoisted.
- Class methods are non-enumerable, so they do not show up in `for...in`. Methods added by assigning to a prototype are enumerable.
- Class bodies are always strict, so an extracted method called alone has `this === undefined` and throws.
- Class syntax gives `extends`, `super`, `static`, getters/setters and real private fields (`#secret`).

## What to say in the interview
"Under the hood a class is still a function with a prototype, so inheritance and `this` work the same. The differences are guard rails: `new` is required, no hoisting, strict mode, non-enumerable methods, and private fields. That is why I prefer classes for readability."

## Common mistakes
- Forgetting `new` (class throws, function leaks `this` onto the global object).
- Using a class before its declaration.
- Passing a class method as a callback and losing `this`.
- Believing `#private` is just a naming convention. It is enforced by the engine.

## Common follow-up questions
- How would you convert a class to a constructor function (what does `extends` become)?
- Why do React class components need `bind` for handlers?
- What are private fields and how are they different from closures?
