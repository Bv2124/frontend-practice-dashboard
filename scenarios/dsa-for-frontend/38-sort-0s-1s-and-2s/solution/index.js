/**
 * WHAT:  sortZeroOneTwo(arr) sorts an array of only 0, 1 and 2 in place, in one pass.
 *        (The "Dutch national flag" problem.)
 * WHY:   Tests two pointer thinking and loop invariants. A plain sort is the lazy
 *        answer; the interviewer wants O(n) time and O(1) space.
 * HOW:
 *   1. Three pointers: low (next slot for a 0), mid (current item), high (next slot for a 2).
 *   2. A 0 is swapped to the front (low) and both low and mid move on.
 *   3. A 1 is already in the middle zone, so only mid moves on.
 *   4. A 2 is swapped to the back (high). Only high moves: the swapped in value is unchecked.
 *   5. Stop when mid passes high. Everything is in place.
 * EDGE CASES: empty array, one element, already sorted, reverse sorted, only one value.
 * COMPLEXITY: O(n) time (each step moves mid or high), O(1) space.
 */
import assert from "node:assert";

function isSortedZeroOneTwo(arr) {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[i - 1]) return false;
  }
  return true;
}

function swap(arr, i, j) {
  const temp = arr[i];
  arr[i] = arr[j];
  arr[j] = temp;
}

function sortZeroOneTwo(arr) {
  // STEP 1: three pointers. Analogy: laundry piles, whites left, darks right.
  let low = 0; // everything before low is 0
  let mid = 0; // the item we are looking at now
  let high = arr.length - 1; // everything after high is 2

  // STEP 2: items from mid to high are still unknown.
  while (mid <= high) {
    if (arr[mid] === 0) {
      // STEP 3: a 0 goes to the front. The item that was at low is a known 1 (or mid itself),
      // so it is safe to advance both pointers.
      swap(arr, low, mid);
      low++;
      mid++;
    } else if (arr[mid] === 1) {
      // STEP 4: a 1 is already in the right zone.
      mid++;
    } else {
      // STEP 5: a 2 goes to the back.
      swap(arr, mid, high);
      high--;
      // COMMON MISTAKE: mid++ here. The value that came from high has not been checked yet.
    }
  }
  // INTERVIEW TIP: say the invariant out loud: [0..low) zeros, [low..mid) ones, (high..end] twos.
  return arr;
}

// ---------- demo and checks ----------
const show = (label, value) => console.log(label, JSON.stringify(value));
show("1. [2,0,2,1,1,0]:", sortZeroOneTwo([2, 0, 2, 1, 1, 0]));
show("2. [0,1,2]:", sortZeroOneTwo([0, 1, 2]));
show("3. [2,2,1,1,0,0]:", sortZeroOneTwo([2, 2, 1, 1, 0, 0]));
show("4. [1,1,1]:", sortZeroOneTwo([1, 1, 1]));
show("5. [2]:", sortZeroOneTwo([2]));
show("6. []:", sortZeroOneTwo([]));
show("7. sorted check:", isSortedZeroOneTwo([0, 0, 1, 2]));

assert.deepStrictEqual(sortZeroOneTwo([2, 0, 2, 1, 1, 0]), [0, 0, 1, 1, 2, 2]);
assert.deepStrictEqual(sortZeroOneTwo([0, 1, 2]), [0, 1, 2]);
assert.deepStrictEqual(sortZeroOneTwo([2, 2, 1, 1, 0, 0]), [0, 0, 1, 1, 2, 2]);
assert.deepStrictEqual(sortZeroOneTwo([1, 1, 1]), [1, 1, 1]);
assert.deepStrictEqual(sortZeroOneTwo([2]), [2]);
assert.deepStrictEqual(sortZeroOneTwo([]), []);
assert.deepStrictEqual(sortZeroOneTwo([2, 1, 0]), [0, 1, 2]);
assert.deepStrictEqual(sortZeroOneTwo([1, 0]), [0, 1]);
assert.deepStrictEqual(sortZeroOneTwo([2, 0]), [0, 2]);
assert.deepStrictEqual(sortZeroOneTwo([0, 0, 0]), [0, 0, 0]);
assert.deepStrictEqual(sortZeroOneTwo([2, 2, 2, 0]), [0, 2, 2, 2]);

// It is in place: the same array object comes back.
const arr = [1, 2, 0];
assert.strictEqual(sortZeroOneTwo(arr), arr);
assert.deepStrictEqual(arr, [0, 1, 2]);

assert.strictEqual(isSortedZeroOneTwo([]), true);
assert.strictEqual(isSortedZeroOneTwo([0, 2, 1]), false);

// Every array of length 0..7 made of 0/1/2 (3^7 = 2187 for the longest) is sorted correctly,
// with the same multiset of values.
function* allArrays(length) {
  const total = 3 ** length;
  for (let n = 0; n < total; n++) {
    const out = [];
    let rest = n;
    for (let i = 0; i < length; i++) {
      out.push(rest % 3);
      rest = Math.floor(rest / 3);
    }
    yield out;
  }
}
for (let length = 0; length <= 7; length++) {
  for (const input of allArrays(length)) {
    const expected = [...input].sort((a, b) => a - b);
    assert.deepStrictEqual(sortZeroOneTwo([...input]), expected, JSON.stringify(input));
  }
}

console.log("8. all checks passed");
