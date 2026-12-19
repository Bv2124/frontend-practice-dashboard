/**
 * WHAT:  Predicts the order of sync code, promise callbacks and timers.
 * WHY:   The event loop is the most common deep JavaScript interview topic.
 * HOW:
 *   1. Run all synchronous code.
 *   2. Drain the microtask queue (promises, queueMicrotask).
 *   3. Run ONE timer callback, drain microtasks again, repeat.
 * EDGE CASES: microtasks queued by microtasks, a microtask queued inside a timer.
 */

// STEP 1: sync code runs first.
console.log("1. script start");

// STEP 2: a timer is a macrotask. It waits until sync code AND microtasks are done.
setTimeout(() => {
  console.log("2. timeout 0 (macrotask)");
  // Microtasks created in a macrotask run right after it, before the next timer.
  Promise.resolve().then(() => console.log("3. microtask inside timeout"));
}, 0);

// A later timer. Shorter delays always run before longer delays.
setTimeout(() => console.log("4. timeout 10 ms"), 10);

// STEP 3: a promise callback is a microtask.
// Analogy: quick sticky notes handled before the next ticket on the rail.
Promise.resolve().then(() => {
  console.log("5. promise then");
  // COMMON MISTAKE: thinking this runs after the timers. It runs in the same microtask drain.
  queueMicrotask(() => console.log("6. microtask queued from a microtask"));
});

// STEP 4: queueMicrotask joins the same queue, after the promise callback above.
queueMicrotask(() => console.log("7. queueMicrotask"));

// INTERVIEW TIP: this line still runs BEFORE every callback above.
console.log("8. script end");
