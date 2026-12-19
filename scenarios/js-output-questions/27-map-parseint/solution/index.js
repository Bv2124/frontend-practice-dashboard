/**
 * WHAT:  Explains the famous ["1","2","3"].map(parseInt) result.
 * WHY:   Tests if you know what arguments `map` passes to its callback.
 * HOW:
 *   1. map calls callback(value, index, array).
 *   2. parseInt(string, radix) treats the index as the radix.
 *   3. Radix 0 = base 10, radix 1 = invalid, radix 2 = binary.
 * EDGE CASES: strings made only of valid binary digits parse "by accident".
 */

// STEP 1: the surprising result.
// parseInt("1", 0) -> 1    (radix 0 means "use base 10")
// parseInt("2", 1) -> NaN  (radix 1 is not a valid base)
// parseInt("3", 2) -> NaN  (the digit 3 does not exist in base 2)
// COMMON MISTAKE: expecting [1, 2, 3].
console.log("1.", ["1", "2", "3"].map(parseInt));

// STEP 2: Number takes only one argument, so extra arguments are ignored.
console.log("2.", ["1", "2", "3"].map(Number));

// STEP 3: wrap in an arrow function and always pass the radix yourself.
// INTERVIEW TIP: say "I always pass the radix to parseInt".
console.log("3.", ["1", "2", "3"].map((s) => parseInt(s, 10)));

// STEP 4: "10" in base 2 is 2, so the third result is a valid number.
// parseInt("10", 0) -> 10, parseInt("10", 1) -> NaN, parseInt("10", 2) -> 2.
console.log("4.", ["10", "10", "10"].map(parseInt));

// STEP 5: sometimes the garbage looks plausible.
// parseInt("1", 0) -> 1, parseInt("7", 1) -> NaN, parseInt("11", 2) -> 3.
console.log("5.", ["1", "7", "11"].map(parseInt));

// STEP 6: proof that map passes three arguments to the callback.
// Analogy: map hands over a form with three boxes, even if you only read one.
console.log(
  "6.",
  ["a", "b"].map(function () {
    return arguments.length;
  })
);
