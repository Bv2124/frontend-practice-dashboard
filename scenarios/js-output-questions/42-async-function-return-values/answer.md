# async function return values

**An `async` function always returns a promise: the returned value becomes its fulfilled value and a thrown error becomes its rejection.** `await` pauses only the async function, not the program.

## Analogy
An async function is a **restaurant order slip**: you always get a slip (promise) immediately, even if the dish is ready. Whether the slip says "ready" or "failed" is filled in later.

## Output
```
1. true
2. Promise { 1 }
3. Promise { <pending> }
4. Promise { undefined }
5. [ 1, 2, undefined ]
6. c failed
7. rejected outside: c failed
8. caught locally
9. inside, before await
10. after calling order()
11. inside, after await
12. done
```

## Key points
- `async function a() { return 1 }` gives `Promise { 1 }` (already settled).
- Returning a promise (`return Promise.resolve(2)`) is flattened: the result promise follows it. It is still `<pending>` right after the call because adopting another promise needs extra microtask ticks.
- No return value means the promise fulfils with `undefined`.
- `throw` inside an async function gives a rejected promise, it does not throw at the call site.
- `await` on a normal value still takes one microtask tick, so code after the call to the async function runs first.
- `try { return p }` returns the promise and the `catch` never sees its rejection; `try { return await p }` catches it.
- Always `await` or `.catch` the returned promise, or the rejection is unhandled.

## What to say in the interview
"An async function always returns a promise. Return values fulfil it, thrown errors reject it. The part before the first `await` runs synchronously, everything after is a microtask. And inside `try/catch` I use `return await` when I want the catch to handle the failure."

## Common mistakes
- Forgetting to `await` an async function and using the promise as the value.
- `return promise` inside `try/catch` and expecting the `catch` to run.
- Assuming `await` blocks the whole program.

## Common follow-up questions
- What does an async arrow function return?
- How do you handle errors from several parallel promises?
