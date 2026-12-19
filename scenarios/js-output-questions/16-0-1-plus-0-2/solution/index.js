/**
 * WHAT:  Floating point surprises and safe ways to deal with them.
 * WHY:   Every web developer handles prices, so this is a practical trap.
 * HOW:
 *   1. Print some sums that are not exact.
 *   2. Compare with a tolerance, round for display, use integers for money.
 *   3. Show the integer limit of doubles.
 * EDGE CASES: toFixed returns a string, large integers.
 */

// STEP 1: the famous one. Binary cannot store 0.1 and 0.2 exactly.
// Analogy: writing 1/3 as 0.333 in decimal.
console.log("1. 0.1 + 0.2:", 0.1 + 0.2);
console.log("2. equals 0.3?", 0.1 + 0.2 === 0.3);
console.log("3. 0.1 * 3:", 0.1 * 3);
console.log("4. 0.1 + 0.7:", 0.1 + 0.7);

// STEP 2: numbers made from powers of two are exact.
console.log("5. 0.5 + 0.25:", 0.5 + 0.25);

// STEP 3: compare with a tolerance.
// INTERVIEW TIP: say "compare the difference, never the values".
console.log("6. close enough:", Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON);

// STEP 4: toFixed rounds for display and returns a STRING.
// COMMON MISTAKE: using the string as a number later.
const fixed = (0.1 + 0.2).toFixed(2);
console.log("7. toFixed:", fixed, typeof fixed);
console.log("8. 1.005.toFixed(2):", (1.005).toFixed(2));

// STEP 5: integers are safe. Use cents for money.
console.log("9. cents:", (10 + 20) / 100);

// STEP 6: integers are exact only up to 2^53 - 1.
console.log("10. max safe:", Number.MAX_SAFE_INTEGER);
console.log("11. past the limit:", Number.MAX_SAFE_INTEGER + 1 === Number.MAX_SAFE_INTEGER + 2);
console.log("12. BigInt is exact:", 9007199254740991n + 2n);
