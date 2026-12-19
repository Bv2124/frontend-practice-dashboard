/**
 * Kadane max subarray
 * Read question.md first. Fill in the function, then press Run.
 * The demo at the bottom prints your result next to the expected result.
 */

function maxSubarray(nums) {
  // TODO: return 0 for an empty array.
  // TODO: start `current` and `best` with the first element (not 0).
  // TODO: for each next number: current = max(number, current + number).
  // TODO: update `best` and return it.
  return undefined;
}

// ---------- demo (do not change) ----------
console.log("1. classic:", JSON.stringify(maxSubarray([-2, 1, -3, 4, -1, 2, 1, -5, 4])), "| expect", JSON.stringify(6));
console.log("2. single element:", JSON.stringify(maxSubarray([1])), "| expect", JSON.stringify(1));
console.log("3. whole array:", JSON.stringify(maxSubarray([5, 4, -1, 7, 8])), "| expect", JSON.stringify(23));
console.log("4. all negative:", JSON.stringify(maxSubarray([-3, -1, -2])), "| expect", JSON.stringify(-1));
console.log("5. empty array:", JSON.stringify(maxSubarray([])), "| expect", JSON.stringify(0));
console.log("6. single negative:", JSON.stringify(maxSubarray([-5])), "| expect", JSON.stringify(-5));
console.log("7. zeros:", JSON.stringify(maxSubarray([0, 0])), "| expect", JSON.stringify(0));
console.log("8. restart after a deep dip:", JSON.stringify(maxSubarray([2, -10, 3, 4])), "| expect", JSON.stringify(7));
console.log("9. extend through a small dip:", JSON.stringify(maxSubarray([2, -1, 2])), "| expect", JSON.stringify(3));
