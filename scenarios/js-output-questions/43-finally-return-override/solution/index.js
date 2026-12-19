/**
 * WHAT:  Shows how return and throw interact with the finally block.
 * WHY:   Interviewers love the "which value is returned?" trick.
 * HOW:
 *   1. The return value is computed first and kept aside.
 *   2. finally runs.
 *   3. If finally returns or throws, that replaces the kept outcome.
 * EDGE CASES: objects vs primitives, continue in loops, Promise.finally.
 */

// STEP 1: finally runs AFTER the return value is computed, BEFORE the caller gets it.
function f1() {
  try {
    return "try";
  } finally {
    console.log("1. finally runs");
  }
}
console.log("2.", f1());

// STEP 2: a return in finally replaces the return in try.
function f2() {
  try {
    return "try";
  } finally {
    return "finally";
  }
}
console.log("3.", f2());

// STEP 3: a return in finally even swallows a thrown error.
// COMMON MISTAKE: this hides real failures. Never return from finally.
function f3() {
  try {
    throw new Error("lost");
  } finally {
    return "swallowed";
  }
}
console.log("4.", f3());

// STEP 4: a primitive is copied when `return x` runs. Changing x later is too late.
function f4() {
  let x = 1;
  try {
    return x;
  } finally {
    x = 2;
  }
}
console.log("5.", f4());

// STEP 5: an object is returned by reference, so finally CAN change its content.
function f5() {
  const o = { n: 1 };
  try {
    return o;
  } finally {
    o.n = 2;
  }
}
console.log("6.", f5());

// STEP 6: finally also runs for `continue` (and `break`).
function f6() {
  for (let i = 0; i < 3; i++) {
    try {
      continue;
    } finally {
      console.log("7. finally for i =", i);
    }
  }
}
f6();

// STEP 7: a throw in finally replaces the pending return.
function f7() {
  try {
    return "ok";
  } finally {
    throw new Error("from finally");
  }
}
try {
  f7();
} catch (error) {
  console.log("8.", error.message);
}

// STEP 8: catch throws, finally returns: the return wins and the error vanishes.
function f8() {
  try {
    throw new Error("a");
  } catch {
    throw new Error("b");
  } finally {
    return "finally wins";
  }
}
console.log("9.", f8());

// STEP 9: Promise.finally is different. Its return value is ignored,
// but a throw inside it rejects the chain.
// INTERVIEW TIP: say "finally passes the original value through".
Promise.resolve("value")
  .finally(() => "ignored")
  .then((value) => {
    console.log("10.", value);
    return Promise.resolve("x").finally(() => {
      throw new Error("finally threw");
    });
  })
  .catch((error) => console.log("11.", error.message));
