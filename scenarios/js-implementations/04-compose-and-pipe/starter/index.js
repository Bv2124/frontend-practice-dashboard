/**
 * Implement pipe (left to right) and compose (right to left). Read question.md for the rules.
 */

function pipe(...fns) {
  // TODO: validate that every item is a function (throw TypeError).
  // TODO: return a function that passes the value through each function in order.
}

function compose(...fns) {
  // TODO: same as pipe, but the functions run from the last one to the first one.
}

// ---------- demo (do not change) ----------
function main() {
  const add1 = (x) => x + 1;
  const double = (x) => x * 2;
  const square = (x) => x * x;

  console.log("1. pipe (expect 36):", pipe(add1, double, square)(2));
  console.log("2. compose (expect 9):", compose(add1, double, square)(2));
  console.log("3. first fn with 2 args (expect 10):", pipe((a, b) => a + b, double)(2, 3));
  console.log("4. empty pipe (expect 5):", pipe()(5));
  try {
    pipe(add1, "x");
    console.log("5. no error thrown (expect a TypeError)");
  } catch (error) {
    console.log("5. error name (expect TypeError):", error.name);
  }
}

try {
  main();
} catch (error) {
  console.log("Not working yet:", error.message);
}
