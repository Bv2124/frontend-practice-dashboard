/**
 * Move zeros
 * Read question.md first. Fill in the function, then press Run.
 * The demo at the bottom prints your result next to the expected result.
 */

function moveZeroes(nums) {
  // TODO: keep a write index `k` for the next non-zero value.
  // TODO: scan the array; put every non-zero value at nums[k] and move k.
  // TODO: make sure the zeros end up at the end. Return `nums` (same array).
  return undefined;
}

// ---------- demo (do not change) ----------
console.log("1. classic:", JSON.stringify(moveZeroes([0, 1, 0, 3, 12])), "| expect", JSON.stringify([1, 3, 12, 0, 0]));
console.log("2. single zero:", JSON.stringify(moveZeroes([0])), "| expect", JSON.stringify([0]));
console.log("3. no zeros:", JSON.stringify(moveZeroes([1, 2])), "| expect", JSON.stringify([1, 2]));
console.log("4. zeros first:", JSON.stringify(moveZeroes([0, 0, 1])), "| expect", JSON.stringify([1, 0, 0]));
console.log("5. negatives:", JSON.stringify(moveZeroes([-1, 0, -2])), "| expect", JSON.stringify([-1, -2, 0]));
console.log("6. empty array:", JSON.stringify(moveZeroes([])), "| expect", JSON.stringify([]));
console.log("7. all zeros:", JSON.stringify(moveZeroes([0, 0, 0])), "| expect", JSON.stringify([0, 0, 0]));
console.log("8. zeros already at the end:", JSON.stringify(moveZeroes([4, 5, 0, 0])), "| expect", JSON.stringify([4, 5, 0, 0]));
console.log("9. same array is returned:", JSON.stringify((() => { const a = [0, 1]; return moveZeroes(a) === a; })()), "| expect", JSON.stringify(true));
console.log("10. array changed in place:", JSON.stringify((() => { const a = [0, 2, 0, 1]; moveZeroes(a); return a; })()), "| expect", JSON.stringify([2, 1, 0, 0]));
