# Generators

**A generator is a function that can pause at `yield` and be resumed with `next()`.** Calling it only creates an iterator; the body runs in slices, one per `next()`.

## Analogy
A **bookmark in a book**: `yield` stops reading and hands you a sentence; `next()` goes back to the bookmark and continues. You can even whisper something into the book when you resume (`next(10)`).

## Output
```
1. created, nothing ran yet
A. start
2. { value: 1, done: false }
B. got 10
3. { value: 20, done: false }
C. got 5
4. { value: 'done', done: true }
5. { value: undefined, done: true }
6. [ 1, 2 ]
7. [ 1, 2, 3 ]
8. [ 'a', 'b', 'c', 'd' ]
```

## Key points
- Nothing in the body runs until the first `next()`.
- `next(v)` makes the paused `yield` expression evaluate to `v`. The argument of the very FIRST `next` is ignored because no `yield` is waiting.
- Each `next()` returns `{ value, done }`.
- `return x` ends the generator with `{ value: x, done: true }`; after that, `{ value: undefined, done: true }`.
- `for...of` and `[...gen]` collect yielded values only; the `return` value is skipped.
- Infinite generators are fine because they are lazy; `break` stops them.
- `yield*` delegates to another iterable.

## What to say in the interview
"A generator is paused and resumed with `next`. The value passed to `next` becomes the result of the current `yield`. Because it is lazy I can model infinite sequences, and iteration with `for...of` ignores the return value."

## Common mistakes
- Expecting the body to run when the generator function is called.
- Passing a value to the first `next()` and expecting it to be used.
- Expecting `[...gen()]` to include the `return` value.

## Common follow-up questions
- What does `gen.return()` or `gen.throw()` do?
- How do generators underlie `redux-saga` or `async/await` polyfills?
