# this in an object method, arrow function and extracted method

**For normal functions `this` is decided by HOW the function is called; for arrow functions it is decided by WHERE the arrow is written.**
Extracting a method from its object removes the object from the call.

## Analogy
A normal function asks "**who called me?**". An arrow function never asks: it uses the `this` of the room where it was born.

## Output
```
1. user.regular(): Ada
2. user.arrow(): undefined
3. viaArrow: Ada
4. viaFunction: undefined
5. extracted(): undefined
6. bound(): Ada
7. strict this: undefined
8. sloppy this is global: true
```

## Key points
- `user.regular()`: called with `user.` in front, so `this` is `user`.
- An arrow function has no own `this`. At the top of a CommonJS module `this` is `module.exports` (an empty object), so `this.name` is `undefined`.
- `const f = user.regular; f()`: no object in front, so `this` is the global object in sloppy mode (and `undefined` in strict mode).
- An arrow function **inside** a method uses the method's `this`; a normal callback inside a method does not.
- `bind` fixes `this` permanently.

## What to say in the interview
"For a regular function `this` is the call-site: `obj.method()` gives obj, a bare call gives undefined or the global object. Arrow functions capture `this` lexically from the enclosing scope, so they are great as callbacks inside methods but a bad choice for object methods."

## Common mistakes
- Using an arrow function as an object method and expecting `this` to be the object.
- Passing `obj.method` as a callback (`setTimeout(obj.method)`) and losing `this`.
- Thinking arrow functions can be fixed with `bind`/`call` (the `this` is ignored).

## Common follow-up questions
- How would you fix the extracted method case? Give two ways.
- What is `this` in a class method that is passed as an event handler?
- What changes if the file starts with 'use strict'?
