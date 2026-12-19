/**
 * Missing number
 * Read question.md first. Fill in the function, then press Run.
 * The demo at the bottom prints your result next to the expected result.
 */

function missingNumber(nums) {
  // TODO: n is nums.length; the values come from 0..n.
  // TODO: compute the missing number (sum formula or XOR).
  // TODO: return it.
  return undefined;
}

// ---------- demo (do not change) ----------
console.log("1. classic:", JSON.stringify(missingNumber([3, 0, 1])), "| expect", JSON.stringify(2));
console.log("2. missing n:", JSON.stringify(missingNumber([0, 1])), "| expect", JSON.stringify(2));
console.log("3. longer array:", JSON.stringify(missingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1])), "| expect", JSON.stringify(8));
console.log("4. single element, missing 1:", JSON.stringify(missingNumber([0])), "| expect", JSON.stringify(1));
console.log("5. single element, missing 0:", JSON.stringify(missingNumber([1])), "| expect", JSON.stringify(0));
console.log("6. empty array:", JSON.stringify(missingNumber([])), "| expect", JSON.stringify(0));
console.log("7. missing zero in a longer array:", JSON.stringify(missingNumber([1, 2, 3, 4])), "| expect", JSON.stringify(0));
console.log("8. unsorted:", JSON.stringify(missingNumber([2, 0, 3])), "| expect", JSON.stringify(1));
