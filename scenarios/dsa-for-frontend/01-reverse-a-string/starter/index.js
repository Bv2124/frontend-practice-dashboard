/**
 * Reverse a string
 * Read question.md first. Fill in the function, then press Run.
 * The demo at the bottom prints your result next to the expected result.
 */

function reverseString(str) {
  // TODO: split `str` into code points (hint: spread, not split('')).
  // TODO: swap characters from both ends with two pointers.
  // TODO: join the characters and return the new string.
  return undefined;
}

// ---------- demo (do not change) ----------
console.log("1. hello:", JSON.stringify(reverseString("hello")), "| expect", JSON.stringify("olleh"));
console.log("2. with spaces:", JSON.stringify(reverseString("abc def")), "| expect", JSON.stringify("fed cba"));
console.log("3. empty string:", JSON.stringify(reverseString("")), "| expect", JSON.stringify(""));
console.log("4. single char:", JSON.stringify(reverseString("a")), "| expect", JSON.stringify("a"));
console.log("5. emoji stays intact:", JSON.stringify(reverseString("a😀b")), "| expect", JSON.stringify("b😀a"));
console.log("6. palindrome:", JSON.stringify(reverseString("madam")), "| expect", JSON.stringify("madam"));
console.log("7. even length:", JSON.stringify(reverseString("ab")), "| expect", JSON.stringify("ba"));
