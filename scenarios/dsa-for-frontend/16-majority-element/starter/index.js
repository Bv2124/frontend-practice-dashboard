/**
 * Majority element
 * Read question.md first. Fill in the function, then press Run.
 * The demo at the bottom prints your result next to the expected result.
 */

function majorityElement(nums) {
  // TODO: pass 1: Boyer-Moore voting to find a candidate.
  // TODO: pass 2: count the candidate to confirm it appears more than n / 2 times.
  // TODO: return the candidate, or null when there is no majority.
  return undefined;
}

// ---------- demo (do not change) ----------
console.log("1. three elements:", JSON.stringify(majorityElement([3, 2, 3])), "| expect", JSON.stringify(3));
console.log("2. seven elements:", JSON.stringify(majorityElement([2, 2, 1, 1, 1, 2, 2])), "| expect", JSON.stringify(2));
console.log("3. single element:", JSON.stringify(majorityElement([1])), "| expect", JSON.stringify(1));
console.log("4. negative majority:", JSON.stringify(majorityElement([-1, -1, 2])), "| expect", JSON.stringify(-1));
console.log("5. no majority:", JSON.stringify(majorityElement([1, 2, 3])), "| expect", JSON.stringify(null));
console.log("6. exactly half is not enough:", JSON.stringify(majorityElement([1, 1, 2, 2])), "| expect", JSON.stringify(null));
console.log("7. empty array:", JSON.stringify(majorityElement([])), "| expect", JSON.stringify(null));
console.log("8. all equal:", JSON.stringify(majorityElement([5, 5, 5, 5])), "| expect", JSON.stringify(5));
console.log("9. majority at the end:", JSON.stringify(majorityElement([1, 2, 2, 2, 3, 2])), "| expect", JSON.stringify(2));
console.log("10. candidate that is not a majority:", JSON.stringify(majorityElement([1, 2, 1, 2, 3])), "| expect", JSON.stringify(null));
