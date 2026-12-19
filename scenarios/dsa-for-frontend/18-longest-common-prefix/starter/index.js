/**
 * Longest common prefix
 * Read question.md first. Fill in the function, then press Run.
 * The demo at the bottom prints your result next to the expected result.
 */

function longestCommonPrefix(strs) {
  // TODO: return "" for an empty list.
  // TODO: use strs[0] as the reference and scan it index by index.
  // TODO: on a mismatch (or a shorter string) return the prefix found so far.
  return undefined;
}

// ---------- demo (do not change) ----------
console.log("1. flower flow flight:", JSON.stringify(longestCommonPrefix(["flower", "flow", "flight"])), "| expect", JSON.stringify("fl"));
console.log("2. no prefix:", JSON.stringify(longestCommonPrefix(["dog", "racecar", "car"])), "| expect", JSON.stringify(""));
console.log("3. inter:", JSON.stringify(longestCommonPrefix(["interview", "internet", "interval"])), "| expect", JSON.stringify("inter"));
console.log("4. one is a prefix of the other:", JSON.stringify(longestCommonPrefix(["ab", "a"])), "| expect", JSON.stringify("a"));
console.log("5. identical strings:", JSON.stringify(longestCommonPrefix(["abc", "abc"])), "| expect", JSON.stringify("abc"));
console.log("6. empty string in list:", JSON.stringify(longestCommonPrefix(["", "b"])), "| expect", JSON.stringify(""));
console.log("7. empty list:", JSON.stringify(longestCommonPrefix([])), "| expect", JSON.stringify(""));
console.log("8. single string:", JSON.stringify(longestCommonPrefix(["alone"])), "| expect", JSON.stringify("alone"));
console.log("9. case sensitive:", JSON.stringify(longestCommonPrefix(["Abc", "abc"])), "| expect", JSON.stringify(""));
console.log("10. short string first:", JSON.stringify(longestCommonPrefix(["a", "ab", "abc"])), "| expect", JSON.stringify("a"));
