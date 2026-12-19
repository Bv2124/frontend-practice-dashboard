/**
 * Group anagrams
 * Read question.md first. Fill in the function, then press Run.
 * The demo at the bottom prints your result next to the expected result.
 */

function groupAnagrams(strs) {
  // TODO: create a Map from "sorted letters" to an array of words.
  // TODO: for each word, build the key and push the word into its bucket.
  // TODO: return the buckets as an array of arrays.
  return undefined;
}

// ---------- demo (do not change) ----------
console.log("1. classic:", JSON.stringify(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])), "| expect", JSON.stringify([["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]));
console.log("2. empty string word:", JSON.stringify(groupAnagrams([""])), "| expect", JSON.stringify([[""]]));
console.log("3. single word:", JSON.stringify(groupAnagrams(["a"])), "| expect", JSON.stringify([["a"]]));
console.log("4. empty list:", JSON.stringify(groupAnagrams([])), "| expect", JSON.stringify([]));
console.log("5. duplicates stay:", JSON.stringify(groupAnagrams(["ab", "ba", "ab"])), "| expect", JSON.stringify([["ab", "ba", "ab"]]));
console.log("6. no anagrams:", JSON.stringify(groupAnagrams(["abc", "def"])), "| expect", JSON.stringify([["abc"], ["def"]]));
console.log("7. prototype-like keys:", JSON.stringify(groupAnagrams(["constructor", "ructocntors"])), "| expect", JSON.stringify([["constructor", "ructocntors"]]));
console.log("8. case sensitive:", JSON.stringify(groupAnagrams(["Ab", "ab"])), "| expect", JSON.stringify([["Ab"], ["ab"]]));
console.log("9. empty strings together:", JSON.stringify(groupAnagrams(["", ""])), "| expect", JSON.stringify([["", ""]]));
