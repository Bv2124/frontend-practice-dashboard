/**
 * WHAT:  Orders nextTick, promise microtasks, setImmediate and setTimeout(0) in Node.
 * WHY:   Classic Node event loop question. It checks that you know the queues.
 * HOW:
 *   1. Synchronous code runs to the end.
 *   2. Then the nextTick queue, then promise microtasks.
 *   3. Then the event loop phases: after I/O comes check (setImmediate), then timers.
 * EDGE CASES: in the main module, timeout vs immediate order is not guaranteed.
 */

const fs = require("node:fs");

// STEP 1: synchronous code runs first, in the order it is written.
console.log("1. sync start");

// STEP 2: schedule the async work from the main module.
// readFile needs real I/O, so its callback comes much later than the microtasks.
fs.readFile(__filename, () => {
  // STEP 4: we are now inside the I/O (poll) phase of the event loop.
  console.log("5. readFile callback (I/O phase)");

  // Schedule one of each. They will NOT run in the order we write them.
  // INTERVIEW TIP: inside an I/O callback, setImmediate always beats setTimeout.
  setTimeout(() => console.log("10. setTimeout 0 (next timers phase)"), 0);
  setImmediate(() => console.log("9. setImmediate (check phase)"));
  process.nextTick(() => console.log("7. nextTick inside callback"));
  Promise.resolve().then(() => console.log("8. promise microtask inside callback"));

  // This sync line runs before everything we just scheduled.
  console.log("6. end of readFile callback (sync)");
});

// STEP 3: these run right after the main script ends, before any I/O callback.
// nextTick queue first, then promise microtasks (in a CommonJS file).
// COMMON MISTAKE: thinking promises always run before nextTick.
process.nextTick(() => console.log("3. nextTick in main module"));
Promise.resolve().then(() => console.log("4. promise microtask in main module"));

console.log("2. sync end of main module");
