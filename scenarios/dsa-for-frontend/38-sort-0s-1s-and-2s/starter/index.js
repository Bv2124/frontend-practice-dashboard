/**
 * Implement sortZeroOneTwo(arr) (in place, one pass) and isSortedZeroOneTwo(arr).
 * Read question.md for the rules. The demo at the bottom prints results.
 */

function isSortedZeroOneTwo(arr) {
  // TODO: return true when every element is >= the one before it.
  return undefined;
}

function sortZeroOneTwo(arr) {
  // TODO: let low = 0, mid = 0, high = arr.length - 1.
  // TODO: while (mid <= high):
  //   - arr[mid] === 0: swap with arr[low], low++, mid++
  //   - arr[mid] === 1: mid++
  //   - arr[mid] === 2: swap with arr[high], high--   (do NOT move mid)
  // TODO: return the same array.
  return arr;
}

// ---------- demo (do not change) ----------
const show = (label, value) => console.log(label, JSON.stringify(value));
show("1. [2,0,2,1,1,0] (expect [0,0,1,1,2,2]):", sortZeroOneTwo([2, 0, 2, 1, 1, 0]));
show("2. [0,1,2] (expect [0,1,2]):", sortZeroOneTwo([0, 1, 2]));
show("3. [2,2,1,1,0,0] (expect [0,0,1,1,2,2]):", sortZeroOneTwo([2, 2, 1, 1, 0, 0]));
show("4. [1,1,1] (expect [1,1,1]):", sortZeroOneTwo([1, 1, 1]));
show("5. [2] (expect [2]):", sortZeroOneTwo([2]));
show("6. [] (expect []):", sortZeroOneTwo([]));
show("7. sorted check (expect true):", isSortedZeroOneTwo([0, 0, 1, 2]));
