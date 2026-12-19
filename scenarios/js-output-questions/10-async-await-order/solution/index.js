/**
 * WHAT:  Order of output for async / await mixed with promises and timers.
 * WHY:   Everyone knows async/await syntax; few can say what runs when.
 * HOW:
 *   1. Run sync code, including the part of an async function before its first await.
 *   2. At await, return to the caller and queue the rest as a microtask.
 *   3. Drain microtasks in order, then run timers.
 * EDGE CASES: promise executors are sync, await on a plain async function result.
 */

async function async1() {
  // STEP 2: still synchronous. We have not hit await yet.
  console.log("2. async1 start");
  // STEP 3: async2 runs sync (it logs), then we pause here.
  // Analogy: a bookmark. The caller carries on, we resume later.
  await async2();
  // STEP 5: this is a microtask continuation.
  console.log("5. async1 end");
}

async function async2() {
  console.log("3. async2");
}

// STEP 1: sync code starts.
console.log("1. script start");

// A timer: macrotask, runs last.
setTimeout(() => console.log("8. setTimeout"), 0);

async1();

// STEP 4: the executor runs synchronously, only the then callback is a microtask.
// COMMON MISTAKE: thinking "promise executor" is printed later.
new Promise((resolve) => {
  console.log("4. promise executor");
  resolve();
}).then(() => console.log("6. promise then"));

// INTERVIEW TIP: say "sync first, then microtasks in the order they were queued, then timers".
console.log("7. script end");
