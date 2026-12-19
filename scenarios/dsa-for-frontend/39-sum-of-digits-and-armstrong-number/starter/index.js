/**
 * Implement sumOfDigits(n), isArmstrong(n) and armstrongNumbersUpTo(limit).
 * Read question.md for the rules. The demo at the bottom prints results.
 */

function sumOfDigits(n) {
  // TODO: take Math.abs(n) so the sign is ignored.
  // TODO: while the number is above 0: add (n % 10) to the total, then n = Math.floor(n / 10).
  return undefined;
}

function isArmstrong(n) {
  // TODO: return false for negatives and non integers (Number.isInteger).
  // TODO: count the digits first (0 counts as one digit).
  // TODO: add digit ** count for every digit and compare the total with n.
  return undefined;
}

function armstrongNumbersUpTo(limit) {
  // TODO: loop from 0 to limit and collect the numbers where isArmstrong is true.
  return undefined;
}

// ---------- demo (do not change) ----------
const show = (label, value) => console.log(label, JSON.stringify(value));
show("1. sumOfDigits(1234) (expect 10):", sumOfDigits(1234));
show("2. sumOfDigits(-905) (expect 14):", sumOfDigits(-905));
show("3. sumOfDigits(0) (expect 0):", sumOfDigits(0));
show("4. isArmstrong(153) (expect true):", isArmstrong(153));
show("5. isArmstrong(9474) (expect true):", isArmstrong(9474));
show("6. isArmstrong(123) (expect false):", isArmstrong(123));
show("7. isArmstrong(7) (expect true):", isArmstrong(7));
show("8. isArmstrong(-153) (expect false):", isArmstrong(-153));
show("9. armstrongNumbersUpTo(500) (expect [0..9,153,370,371,407]):", armstrongNumbersUpTo(500));
