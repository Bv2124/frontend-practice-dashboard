# Labelled output with setTimeout(0) vs setImmediate vs process.nextTick

**Node runs synchronous code first, then the `process.nextTick` queue, then promise microtasks, and only then moves on through the event loop phases.** `setImmediate` runs in the check phase, `setTimeout` in the timers phase.

## Analogy
A **restaurant kitchen**: the cook finishes the dish in hand (sync code), then handles sticky notes on their own station (`nextTick`), then the notes from the waiter (promise microtasks), and only then looks at the main order board (event loop phases).

## Output
```
1. sync start
2. sync end of main module
3. nextTick in main module
4. promise microtask in main module
5. readFile callback (I/O phase)
6. end of readFile callback (sync)
7. nextTick inside callback
8. promise microtask inside callback
9. setImmediate (check phase)
10. setTimeout 0 (next timers phase)
```

## Key points
- Order of priority after the current code: `process.nextTick` queue, promise microtasks, then the event loop phases.
- Event loop phases (simplified): timers, pending callbacks, poll (I/O), check (`setImmediate`), close callbacks.
- `fs.readFile` callbacks run in the poll (I/O) phase. After the poll phase comes the check phase, so `setImmediate` runs **before** the next timers phase, and `setTimeout(0)` waits for the next loop. Inside an I/O callback this order is always the same.
- In the main module the order of `setTimeout(0)` and `setImmediate` depends on how fast the process starts, so it can vary between runs.
- `nextTick` is not part of the event loop: it runs right after the current operation, before promises (in CommonJS).
- Recursive `nextTick` calls can starve I/O because the loop never moves on.
- `setTimeout(fn, 0)` is actually 1 ms minimum.

## What to say in the interview
"Synchronous code first, then the nextTick queue, then promise microtasks. After that the event loop runs its phases. setImmediate runs in the check phase right after I/O polling, setTimeout in the timers phase. Outside of an I/O callback their order is not guaranteed, inside one setImmediate always wins."

## Common mistakes
- Saying `setTimeout(0)` and `setImmediate` always run in a fixed order in the main module.
- Thinking `nextTick` is the same as a promise microtask (it runs earlier in CommonJS).
- Using recursive `nextTick` for "yielding" and blocking I/O.

## Common follow-up questions
- What changes when the same code runs as an ES module (promises vs `nextTick` order)?
- What are the other phases of the Node event loop?
