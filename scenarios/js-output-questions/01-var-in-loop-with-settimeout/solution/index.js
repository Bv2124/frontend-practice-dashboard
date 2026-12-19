/**
 * WHAT:  Shows why `var` and `let` behave differently inside a loop with timers.
 * WHY:   Interviewers use it to test scope, closures and the event loop in one question.
 * HOW:
 *   1. The loop runs to the end first (synchronous code).
 *   2. The timers fire later (macrotasks).
 *   3. `var` has ONE shared variable, `let` has one per iteration.
 * EDGE CASES: a delay of 0 ms still waits for the current code to finish.
 */

// STEP 1: `var` is function scoped. There is a single `i` for all iterations.
// Analogy: one whiteboard that every callback reads later.
for (var i = 0; i < 3; i++) {
  // STEP 2: this callback is scheduled, not run. It runs after the loop ends.
  setTimeout(function () {
    // By now i === 3, so every callback prints 3.
    // COMMON MISTAKE: expecting 0, 1, 2 here.
    console.log("var loop:", i);
  }, 0);
}

// STEP 3: `let` is block scoped. Every iteration gets its own `j`.
// Analogy: a new sticky note for each round.
// INTERVIEW TIP: say "each closure captures its own binding".
for (let j = 0; j < 3; j++) {
  setTimeout(function () {
    console.log("let loop:", j);
  }, 0);
}
