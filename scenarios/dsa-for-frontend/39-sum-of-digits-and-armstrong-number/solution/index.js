/**
 * WHAT:  sumOfDigits(n) adds up the digits of an integer.
 *        isArmstrong(n) checks if n equals the sum of its digits, each raised to the
 *        power of the digit count (153 = 1^3 + 5^3 + 3^3).
 *        armstrongNumbersUpTo(limit) lists all of them up to a limit.
 * WHY:   A warm up that checks you know modulo and integer division, can handle
 *        edge cases (0, negatives, decimals) and can explain a loop clearly.
 * HOW:
 *   1. The last digit of n is n % 10.
 *   2. Removing the last digit is Math.floor(n / 10).
 *   3. Repeat until nothing is left. Sum the digits for sumOfDigits.
 *   4. For Armstrong: count the digits first, then sum digit ** count and compare.
 * EDGE CASES: 0 (one digit), negative numbers, decimals, single digit numbers.
 * COMPLEXITY: O(d) time per number (d = number of digits), O(1) space.
 */
import assert from "node:assert";

function sumOfDigits(n) {
  // STEP 1: ignore the sign. COMMON MISTAKE: -123 % 10 is -3 in JavaScript.
  let rest = Math.abs(n);
  let total = 0;

  // STEP 2: peel digits off the right.
  // Analogy: take the top coin off a stack, then look at the next one.
  while (rest > 0) {
    total += rest % 10; // the last digit
    rest = Math.floor(rest / 10); // COMMON MISTAKE: forgetting floor gives decimals and loops forever
  }
  return total;
}

function countDigits(n) {
  // 0 has one digit, but the loop below would count none.
  if (n === 0) return 1;
  let count = 0;
  let rest = n;
  while (rest > 0) {
    count++;
    rest = Math.floor(rest / 10);
  }
  return count;
}

function isArmstrong(n) {
  // STEP 3: only non negative integers can be Armstrong numbers.
  if (!Number.isInteger(n) || n < 0) return false;

  // STEP 4: the exponent is the number of digits, so count them first.
  const power = countDigits(n);

  // STEP 5: add digit ** power for every digit. We work on a copy (rest)
  // so we can still compare with the original n.
  // COMMON MISTAKE: changing n itself and then comparing with the changed value.
  let rest = n;
  let total = 0;
  while (rest > 0) {
    total += (rest % 10) ** power;
    rest = Math.floor(rest / 10);
  }
  // 0 never enters the loop, so total stays 0 and 0 === 0 is correctly true.
  // INTERVIEW TIP: mention that every single digit number is its own Armstrong number.
  return total === n;
}

function armstrongNumbersUpTo(limit) {
  // STEP 6: brute force over the range is fine: O(limit * d).
  const found = [];
  for (let n = 0; n <= limit; n++) {
    if (isArmstrong(n)) found.push(n);
  }
  return found;
}

// A string based version of the sum, for comparison.
const sumOfDigitsString = (n) =>
  String(Math.abs(n))
    .split("")
    .reduce((sum, digit) => sum + Number(digit), 0);

// ---------- demo and checks ----------
const show = (label, value) => console.log(label, JSON.stringify(value));
show("1. sumOfDigits(1234):", sumOfDigits(1234));
show("2. sumOfDigits(-905):", sumOfDigits(-905));
show("3. sumOfDigits(0):", sumOfDigits(0));
show("4. isArmstrong(153):", isArmstrong(153));
show("5. isArmstrong(9474):", isArmstrong(9474));
show("6. isArmstrong(123):", isArmstrong(123));
show("7. isArmstrong(7):", isArmstrong(7));
show("8. isArmstrong(-153):", isArmstrong(-153));
show("9. armstrongNumbersUpTo(500):", armstrongNumbersUpTo(500));

assert.strictEqual(sumOfDigits(1234), 10);
assert.strictEqual(sumOfDigits(-905), 14);
assert.strictEqual(sumOfDigits(0), 0);
assert.strictEqual(sumOfDigits(7), 7);
assert.strictEqual(sumOfDigits(1000000), 1);
assert.strictEqual(sumOfDigits(999999999), 81);
assert.strictEqual(sumOfDigits(1234), sumOfDigitsString(1234));

assert.strictEqual(isArmstrong(153), true);
assert.strictEqual(isArmstrong(370), true);
assert.strictEqual(isArmstrong(371), true);
assert.strictEqual(isArmstrong(407), true);
assert.strictEqual(isArmstrong(1634), true);
assert.strictEqual(isArmstrong(9474), true);
assert.strictEqual(isArmstrong(54748), true); // five digits
assert.strictEqual(isArmstrong(123), false);
assert.strictEqual(isArmstrong(10), false);
assert.strictEqual(isArmstrong(0), true);
assert.strictEqual(isArmstrong(7), true);
assert.strictEqual(isArmstrong(-153), false);
assert.strictEqual(isArmstrong(1.5), false);
assert.strictEqual(isArmstrong(NaN), false);

assert.deepStrictEqual(armstrongNumbersUpTo(500), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 153, 370, 371, 407]);
assert.deepStrictEqual(armstrongNumbersUpTo(-1), []);
assert.deepStrictEqual(armstrongNumbersUpTo(10000).slice(-4), [407, 1634, 8208, 9474]);

// The math and string versions agree for the first few thousand numbers.
for (let n = 0; n < 5000; n++) {
  assert.strictEqual(sumOfDigits(n), sumOfDigitsString(n));
}

console.log("10. all checks passed");
