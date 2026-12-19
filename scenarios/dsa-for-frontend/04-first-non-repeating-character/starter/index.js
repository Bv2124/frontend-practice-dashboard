/**
 * First non-repeating character
 * Read question.md first. Fill in the function, then press Run.
 * The demo at the bottom prints your result next to the expected result.
 */

function firstUniqueChar(str) {
  // TODO: pass 1: count each character in a Map.
  // TODO: pass 2: return the first character whose count is 1.
  // TODO: return null if no character is unique.
  return undefined;
}

// ---------- demo (do not change) ----------
console.log("1. swiss:", JSON.stringify(firstUniqueChar("swiss")), "| expect", JSON.stringify("w"));
console.log("2. leetcode:", JSON.stringify(firstUniqueChar("leetcode")), "| expect", JSON.stringify("l"));
console.log("3. loveleetcode:", JSON.stringify(firstUniqueChar("loveleetcode")), "| expect", JSON.stringify("v"));
console.log("4. all repeat:", JSON.stringify(firstUniqueChar("aabb")), "| expect", JSON.stringify(null));
console.log("5. empty string:", JSON.stringify(firstUniqueChar("")), "| expect", JSON.stringify(null));
console.log("6. single char:", JSON.stringify(firstUniqueChar("a")), "| expect", JSON.stringify("a"));
console.log("7. unique at the end:", JSON.stringify(firstUniqueChar("aabbc")), "| expect", JSON.stringify("c"));
console.log("8. case sensitive:", JSON.stringify(firstUniqueChar("aA")), "| expect", JSON.stringify("a"));
console.log("9. emoji:", JSON.stringify(firstUniqueChar("😀a😀")), "| expect", JSON.stringify("a"));
