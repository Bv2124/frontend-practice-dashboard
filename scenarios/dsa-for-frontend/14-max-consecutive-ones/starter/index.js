/**
 * Max consecutive ones
 * Read question.md first. Fill in the function, then press Run.
 * The demo at the bottom prints your result next to the expected result.
 */

function findMaxConsecutiveOnes(nums) {
  // TODO: keep `run` (current streak) and `best` (longest streak).
  // TODO: on a 1 increase run and update best; on a 0 reset run.
  // TODO: return best.
  return undefined;
}

// ---------- demo (do not change) ----------
console.log("1. classic:", JSON.stringify(findMaxConsecutiveOnes([1, 1, 0, 1, 1, 1])), "| expect", JSON.stringify(3));
console.log("2. isolated ones:", JSON.stringify(findMaxConsecutiveOnes([1, 0, 1, 0])), "| expect", JSON.stringify(1));
console.log("3. all ones:", JSON.stringify(findMaxConsecutiveOnes([1, 1, 1])), "| expect", JSON.stringify(3));
console.log("4. no ones:", JSON.stringify(findMaxConsecutiveOnes([0, 0])), "| expect", JSON.stringify(0));
console.log("5. empty array:", JSON.stringify(findMaxConsecutiveOnes([])), "| expect", JSON.stringify(0));
console.log("6. single one:", JSON.stringify(findMaxConsecutiveOnes([1])), "| expect", JSON.stringify(1));
console.log("7. longest run at the start:", JSON.stringify(findMaxConsecutiveOnes([1, 1, 1, 0, 1])), "| expect", JSON.stringify(3));
console.log("8. longest run at the end:", JSON.stringify(findMaxConsecutiveOnes([0, 1, 1])), "| expect", JSON.stringify(2));
console.log("9. run in the middle:", JSON.stringify(findMaxConsecutiveOnes([0, 1, 1, 0, 1])), "| expect", JSON.stringify(2));
