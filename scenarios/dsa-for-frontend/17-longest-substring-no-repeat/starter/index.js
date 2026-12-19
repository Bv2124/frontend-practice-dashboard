/**
 * Longest substring without repeating characters
 * Read question.md first. Fill in the function, then press Run.
 * The demo at the bottom prints your result next to the expected result.
 */

function lengthOfLongestSubstring(s) {
  // TODO: keep a Map of character -> last index seen, plus `left` and `best`.
  // TODO: for each index `right`, move `left` past a repeated character.
  // TODO: update `best` with the window size and return it.
  return undefined;
}

// ---------- demo (do not change) ----------
console.log("1. abcabcbb:", JSON.stringify(lengthOfLongestSubstring("abcabcbb")), "| expect", JSON.stringify(3));
console.log("2. all the same:", JSON.stringify(lengthOfLongestSubstring("bbbbb")), "| expect", JSON.stringify(1));
console.log("3. pwwkew:", JSON.stringify(lengthOfLongestSubstring("pwwkew")), "| expect", JSON.stringify(3));
console.log("4. empty string:", JSON.stringify(lengthOfLongestSubstring("")), "| expect", JSON.stringify(0));
console.log("5. single space:", JSON.stringify(lengthOfLongestSubstring(" ")), "| expect", JSON.stringify(1));
console.log("6. abba trap:", JSON.stringify(lengthOfLongestSubstring("abba")), "| expect", JSON.stringify(2));
console.log("7. dvdf:", JSON.stringify(lengthOfLongestSubstring("dvdf")), "| expect", JSON.stringify(3));
console.log("8. single char:", JSON.stringify(lengthOfLongestSubstring("a")), "| expect", JSON.stringify(1));
console.log("9. tmmzuxt:", JSON.stringify(lengthOfLongestSubstring("tmmzuxt")), "| expect", JSON.stringify(5));
console.log("10. all unique:", JSON.stringify(lengthOfLongestSubstring("abcdef")), "| expect", JSON.stringify(6));
console.log("11. case sensitive:", JSON.stringify(lengthOfLongestSubstring("aAaA")), "| expect", JSON.stringify(2));
