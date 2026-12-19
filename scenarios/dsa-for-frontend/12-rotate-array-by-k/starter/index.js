/**
 * Rotate array by k
 * Read question.md first. Fill in the function, then press Run.
 * The demo at the bottom prints your result next to the expected result.
 */

function rotate(nums, k) {
  // TODO: reduce k with k % nums.length (careful with an empty array).
  // TODO: reverse the whole array, then reverse the first k items,
  //       then reverse the rest. Write a small reverse(left, right) helper.
  // TODO: return `nums` (the same array).
  return undefined;
}

// ---------- demo (do not change) ----------
console.log("1. rotate by 3:", JSON.stringify(rotate([1, 2, 3, 4, 5, 6, 7], 3)), "| expect", JSON.stringify([5, 6, 7, 1, 2, 3, 4]));
console.log("2. negatives:", JSON.stringify(rotate([-1, -100, 3, 99], 2)), "| expect", JSON.stringify([3, 99, -1, -100]));
console.log("3. k larger than length:", JSON.stringify(rotate([1, 2, 3], 4)), "| expect", JSON.stringify([3, 1, 2]));
console.log("4. k is zero:", JSON.stringify(rotate([1, 2], 0)), "| expect", JSON.stringify([1, 2]));
console.log("5. one element:", JSON.stringify(rotate([1], 5)), "| expect", JSON.stringify([1]));
console.log("6. empty array:", JSON.stringify(rotate([], 3)), "| expect", JSON.stringify([]));
console.log("7. k equals length:", JSON.stringify(rotate([1, 2, 3], 3)), "| expect", JSON.stringify([1, 2, 3]));
console.log("8. k is length minus one:", JSON.stringify(rotate([1, 2, 3, 4], 3)), "| expect", JSON.stringify([2, 3, 4, 1]));
console.log("9. two elements:", JSON.stringify(rotate([1, 2], 1)), "| expect", JSON.stringify([2, 1]));
console.log("10. same array is returned:", JSON.stringify((() => { const a = [1, 2, 3]; return rotate(a, 1) === a; })()), "| expect", JSON.stringify(true));
