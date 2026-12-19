/**
 * WHAT:  Order of logs when several promise chains run at the same time.
 * WHY:   Shows that you can simulate the microtask queue, not just name it.
 * HOW:
 *   1. Each .then callback is queued when the previous promise settles.
 *   2. Independent chains advance one step per round.
 *   3. Returning a promise from .then costs extra rounds.
 * EDGE CASES: non-function arguments to .then.
 */

const log = (msg) => console.log(msg);

// STEP 1: two chains started in the same tick. They interleave.
// Analogy: one cashier serving two lines in turn.
const part1 = Promise.all([
  Promise.resolve()
    .then(() => log("1. A1"))
    .then(() => log("2. A2"))
    .then(() => log("3. A3")),
  Promise.resolve()
    .then(() => log("4. B1"))
    .then(() => log("5. B2")),
]);
log("6. sync end of part 1");

// STEP 2: wait for part 1 to finish, then start part 2.
part1
  .then(() => {
    log("--- part 2: returning a promise is slower ---");
    return Promise.all([
      Promise.resolve()
        .then(() => {
          log("7. p1 a");
          // COMMON MISTAKE: assuming this costs the same as returning a plain value.
          return Promise.resolve("value");
        })
        .then(() => log("8. p1 b")),
      Promise.resolve()
        .then(() => log("9. p2 a"))
        .then(() => log("10. p2 b"))
        .then(() => log("11. p2 c"))
        .then(() => log("12. p2 d")),
    ]);
  })
  .then(() => {
    // STEP 3: a non-function argument is ignored, the value passes through.
    // INTERVIEW TIP: .then(2) does NOT replace the result with 2.
    log("--- part 3: non-function argument ---");
    return Promise.resolve(1)
      .then(2)
      .then((value) => log("13. value is still " + value));
  });
