/**
 * Implement curry(fn). Read question.md for the rules.
 * The demo at the bottom prints results so you can check your work.
 */

function curry(fn) {
  // TODO: if enough arguments were collected (compare with fn.length), call fn.
  // TODO: otherwise return a function that merges the old and new arguments and checks again.
}

// ---------- demo (do not change) ----------
function main() {
  const add = (a, b, c) => a + b + c;
  const c = curry(add);

  console.log("1. c(1)(2)(3) (expect 6):", c(1)(2)(3));
  console.log("2. c(1, 2)(3) (expect 6):", c(1, 2)(3));
  console.log("3. c(1)(2, 3) (expect 6):", c(1)(2, 3));
  console.log("4. c(1, 2, 3) (expect 6):", c(1, 2, 3));

  const add1 = c(1);
  console.log("5. add1(2)(3) (expect 6):", add1(2)(3));
  console.log("6. add1(10)(20) (expect 31):", add1(10)(20));

  console.log("7. zero arity (expect hi):", curry(() => "hi")());
}

try {
  main();
} catch (error) {
  console.log("Not working yet:", error.message);
}
