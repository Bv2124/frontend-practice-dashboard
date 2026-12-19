/**
 * Palindrome
 * Read question.md first. Fill in the function, then press Run.
 * The demo at the bottom prints your result next to the expected result.
 */

function isPalindrome(str) {
  // TODO: put two pointers at the start and end of `str`.
  // TODO: skip characters that are not letters or digits.
  // TODO: compare lower cased characters and return false on a mismatch.
  return undefined;
}

// ---------- demo (do not change) ----------
console.log("1. classic sentence:", JSON.stringify(isPalindrome("A man, a plan, a canal: Panama")), "| expect", JSON.stringify(true));
console.log("2. not a palindrome:", JSON.stringify(isPalindrome("race a car")), "| expect", JSON.stringify(false));
console.log("3. empty string:", JSON.stringify(isPalindrome("")), "| expect", JSON.stringify(true));
console.log("4. only a space:", JSON.stringify(isPalindrome(" ")), "| expect", JSON.stringify(true));
console.log("5. digit vs letter:", JSON.stringify(isPalindrome("0P")), "| expect", JSON.stringify(false));
console.log("6. single char:", JSON.stringify(isPalindrome("a")), "| expect", JSON.stringify(true));
console.log("7. quote and case:", JSON.stringify(isPalindrome("No 'x' in Nixon")), "| expect", JSON.stringify(true));
console.log("8. two different chars:", JSON.stringify(isPalindrome("ab")), "| expect", JSON.stringify(false));
console.log("9. accented letters:", JSON.stringify(isPalindrome("Éé")), "| expect", JSON.stringify(true));
console.log("10. only punctuation:", JSON.stringify(isPalindrome(".,!")), "| expect", JSON.stringify(true));
