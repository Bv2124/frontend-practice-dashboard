/**
 * FizzBuzz
 * Read question.md first. Fill in the function, then press Run.
 * The demo at the bottom prints your result next to the expected result.
 */

function fizzBuzz(n) {
  // TODO: loop from 1 to n and build the output array.
  // TODO: multiples of 3 -> "Fizz", of 5 -> "Buzz", of both -> "FizzBuzz".
  // TODO: otherwise use the number as a string. Return the array.
  return undefined;
}

// ---------- demo (do not change) ----------
console.log("1. n = 0:", JSON.stringify(fizzBuzz(0)), "| expect", JSON.stringify([]));
console.log("2. n = 1:", JSON.stringify(fizzBuzz(1)), "| expect", JSON.stringify(["1"]));
console.log("3. n = 3:", JSON.stringify(fizzBuzz(3)), "| expect", JSON.stringify(["1", "2", "Fizz"]));
console.log("4. n = 5:", JSON.stringify(fizzBuzz(5)), "| expect", JSON.stringify(["1", "2", "Fizz", "4", "Buzz"]));
console.log("5. negative n:", JSON.stringify(fizzBuzz(-4)), "| expect", JSON.stringify([]));
console.log("6. n = 10:", JSON.stringify(fizzBuzz(10)), "| expect", JSON.stringify(["1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz"]));
console.log("7. n = 15 ends with FizzBuzz:", JSON.stringify(fizzBuzz(15)), "| expect", JSON.stringify(["1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz", "11", "Fizz", "13", "14", "FizzBuzz"]));
