/**
 * Second largest number
 * Read question.md first. Fill in the function, then press Run.
 * The demo at the bottom prints your result next to the expected result.
 */

function secondLargest(nums) {
  // TODO: keep `largest` and `second` (start both as null, not 0).
  // TODO: loop once; update both values as the rules in question.md say.
  // TODO: return `second` (null if there is no second distinct value).
  return undefined;
}

// ---------- demo (do not change) ----------
console.log("1. normal:", JSON.stringify(secondLargest([3, 1, 4, 2])), "| expect", JSON.stringify(3));
console.log("2. duplicate max:", JSON.stringify(secondLargest([5, 5, 4])), "| expect", JSON.stringify(4));
console.log("3. max twice in the middle:", JSON.stringify(secondLargest([10, 9, 10, 8])), "| expect", JSON.stringify(9));
console.log("4. negatives:", JSON.stringify(secondLargest([-1, -5, -3])), "| expect", JSON.stringify(-3));
console.log("5. all equal:", JSON.stringify(secondLargest([5, 5, 5])), "| expect", JSON.stringify(null));
console.log("6. single element:", JSON.stringify(secondLargest([7])), "| expect", JSON.stringify(null));
console.log("7. empty array:", JSON.stringify(secondLargest([])), "| expect", JSON.stringify(null));
console.log("8. two elements:", JSON.stringify(secondLargest([1, 2])), "| expect", JSON.stringify(1));
console.log("9. ascending:", JSON.stringify(secondLargest([1, 2, 3, 4, 5])), "| expect", JSON.stringify(4));
console.log("10. input not mutated:", JSON.stringify((() => { const a = [3, 1, 2]; secondLargest(a); return a; })()), "| expect", JSON.stringify([3, 1, 2]));
