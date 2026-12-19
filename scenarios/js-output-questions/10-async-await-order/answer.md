# async / await order

**An `async` function runs synchronously until its first `await`. The code after `await` becomes a microtask continuation.**
The caller gets control back as soon as the function hits `await`.

## Analogy
`await` is a **bookmark**: you put the book down, go do other chores (the caller continues), and come back to the bookmark when the awaited thing is ready.

## Output
```
1. script start
2. async1 start
3. async2
4. promise executor
7. script end
5. async1 end
6. promise then
8. setTimeout
```

## Key points
- Everything before the first `await` runs sync, including the call `async2()` and its log.
- `await x` pauses the function and schedules the rest as a microtask once `x` is settled.
- So `async1 end` runs after all the sync code of the script, but before any timer.
- A `new Promise` executor runs synchronously; only its `.then` callback is a microtask.
- Queue order inside microtasks follows the order in which the continuations were registered: `await` came first, so `async1 end` before `promise then`.

## What to say in the interview
"An async function runs like a normal function up to the first await. At the await, the rest of the function is scheduled as a microtask and control returns to the caller. All sync code finishes, then microtasks run in the order they were queued, and timers come last."

## Common mistakes
- Thinking `await` blocks the whole program. It only pauses that function.
- Thinking the body of an async function is asynchronous from the first line.
- Believing timers can run before microtasks.

## Common follow-up questions
- What changes if `async2` returns a non-native thenable?
- How would the output change if you wrote `await` inside a `for` loop?
- What does an unhandled rejection in an async function do in Node?
