/**
 * Anagram check
 * Read question.md first. Fill in the function, then press Run.
 * The demo at the bottom prints your result next to the expected result.
 */

function isAnagram(a, b) {
  // TODO: if the lengths differ, return false.
  // TODO: count the characters of `a` in a Map.
  // TODO: walk `b` and decrease the counts; return false if one is missing.
  return undefined;
}

// ---------- demo (do not change) ----------
console.log("1. listen/silent:", JSON.stringify(isAnagram("listen", "silent")), "| expect", JSON.stringify(true));
console.log("2. rat/car:", JSON.stringify(isAnagram("rat", "car")), "| expect", JSON.stringify(false));
console.log("3. both empty:", JSON.stringify(isAnagram("", "")), "| expect", JSON.stringify(true));
console.log("4. different length:", JSON.stringify(isAnagram("a", "ab")), "| expect", JSON.stringify(false));
console.log("5. same letters, other counts:", JSON.stringify(isAnagram("aab", "abb")), "| expect", JSON.stringify(false));
console.log("6. anagram/nagaram:", JSON.stringify(isAnagram("anagram", "nagaram")), "| expect", JSON.stringify(true));
console.log("7. case sensitive:", JSON.stringify(isAnagram("Ab", "ab")), "| expect", JSON.stringify(false));
console.log("8. emoji:", JSON.stringify(isAnagram("a😀", "😀a")), "| expect", JSON.stringify(true));
console.log("9. spaces count:", JSON.stringify(isAnagram("a b", "ab ")), "| expect", JSON.stringify(true));
