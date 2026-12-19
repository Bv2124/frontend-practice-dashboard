/**
 * Two Sum
 * Read question.md first. Fill in the function, then press Run.
 * The demo at the bottom prints your result next to the expected result.
 */

function twoSum(nums, target) {
  // TODO: create a Map of value -> index for the numbers seen so far.
  // TODO: for each number, look for the complement (target - number) in the Map.
  // TODO: return [indexOfComplement, currentIndex], or [] if nothing matches.
  return undefined;
}

// ---------- demo (do not change) ----------
console.log("1. two sum:", JSON.stringify(twoSum([2, 7, 11, 15], 9)), "| expect", JSON.stringify([0, 1]));
console.log("2. pair in the middle:", JSON.stringify(twoSum([3, 2, 4], 6)), "| expect", JSON.stringify([1, 2]));
console.log("3. duplicates:", JSON.stringify(twoSum([3, 3], 6)), "| expect", JSON.stringify([0, 1]));
console.log("4. negatives and zero target:", JSON.stringify(twoSum([-3, 4, 3, 90], 0)), "| expect", JSON.stringify([0, 2]));
console.log("5. no pair:", JSON.stringify(twoSum([1, 2, 3], 7)), "| expect", JSON.stringify([]));
console.log("6. empty array:", JSON.stringify(twoSum([], 5)), "| expect", JSON.stringify([]));
console.log("7. single element can not pair with itself:", JSON.stringify(twoSum([3], 6)), "| expect", JSON.stringify([]));
console.log("8. pair at the end:", JSON.stringify(twoSum([1, 5, 9, 14], 23)), "| expect", JSON.stringify([2, 3]));
console.log("9. zeros:", JSON.stringify(twoSum([0, 4, 3, 0], 0)), "| expect", JSON.stringify([0, 3]));
