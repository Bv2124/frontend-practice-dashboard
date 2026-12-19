/**
 * WHAT:  topKFrequent(nums, k) returns the k most frequent values, most frequent
 *        first. Ties are broken by first appearance in the array.
 * WHY:   The standard "hash map plus ordering" question. It shows whether you can go
 *        from a simple O(n log n) answer to an O(n) one and explain the trade off.
 * HOW:
 *   1. Count every value in a Map (insertion order = first seen order).
 *   2. Make n + 1 buckets. buckets[c] lists the values that occur exactly c times.
 *   3. Walk the buckets from the highest count down to 1.
 *   4. Push values into the result until it holds k values, then stop.
 * EDGE CASES: empty array, k <= 0, k larger than the number of distinct values,
 *             negative numbers, ties.
 * COMPLEXITY: O(n) time, O(n) space (the sort version is O(n log n)).
 */
import assert from "node:assert";

function topKFrequent(nums, k) {
  // STEP 1: guard the trivial inputs first.
  if (k <= 0 || nums.length === 0) return [];

  // STEP 2: count. A Map keeps insertion order and real number keys.
  // COMMON MISTAKE: a plain object turns the numbers into strings.
  const counts = new Map();
  for (const n of nums) {
    counts.set(n, (counts.get(n) || 0) + 1);
  }

  // STEP 3: bucket by count. A value can occur at most nums.length times.
  // Analogy: shelves labelled "1 vote", "2 votes", ... and each name goes on its shelf.
  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [value, count] of counts) {
    buckets[count].push(value); // Map order => ties stay in first seen order
  }

  // STEP 4: read the shelves from the top until we have k values.
  const result = [];
  for (let count = nums.length; count >= 1 && result.length < k; count--) {
    for (const value of buckets[count]) {
      result.push(value);
      if (result.length === k) break; // INTERVIEW TIP: stop early, never return more than k
    }
  }
  return result;
}

// The simple O(n log n) version, for comparison. sort() is stable in modern JS,
// so equal counts keep their first seen order from the Map.
function topKFrequentSorted(nums, k) {
  if (k <= 0) return [];
  const counts = new Map();
  for (const n of nums) counts.set(n, (counts.get(n) || 0) + 1);
  return [...counts]
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([value]) => value);
}

// ---------- demo and checks ----------
const show = (label, value) => console.log(label, JSON.stringify(value));
show("1. [1,1,1,2,2,3] k=2:", topKFrequent([1, 1, 1, 2, 2, 3], 2));
show("2. [4] k=1:", topKFrequent([4], 1));
show("3. [5,3,5,3,7] k=2:", topKFrequent([5, 3, 5, 3, 7], 2));
show("4. [1,2,3] k=5:", topKFrequent([1, 2, 3], 5));
show("5. [1,2,2] k=0:", topKFrequent([1, 2, 2], 0));
show("6. [] k=3:", topKFrequent([], 3));
show("7. [-1,-1,0,0,0] k=1:", topKFrequent([-1, -1, 0, 0, 0], 1));

assert.deepStrictEqual(topKFrequent([1, 1, 1, 2, 2, 3], 2), [1, 2]);
assert.deepStrictEqual(topKFrequent([4], 1), [4]);
assert.deepStrictEqual(topKFrequent([5, 3, 5, 3, 7], 2), [5, 3]); // tie: 5 first
assert.deepStrictEqual(topKFrequent([3, 5, 3, 5, 7], 2), [3, 5]);
assert.deepStrictEqual(topKFrequent([1, 2, 3], 5), [1, 2, 3]);
assert.deepStrictEqual(topKFrequent([1, 2, 2], 0), []);
assert.deepStrictEqual(topKFrequent([], 3), []);
assert.deepStrictEqual(topKFrequent([-1, -1, 0, 0, 0], 1), [0]);
assert.deepStrictEqual(topKFrequent([7, 7, 7, 7], 3), [7]);
assert.deepStrictEqual(topKFrequent([2, 1, 1, 3, 3, 3, 2, 2, 2], 3), [2, 3, 1]);
assert.ok(topKFrequent([1, 2, 2], 1)[0] === 2 && typeof topKFrequent([1, 2, 2], 1)[0] === "number");

// The input is not changed.
const input = [3, 1, 3, 2, 1, 3];
const copy = [...input];
topKFrequent(input, 2);
assert.deepStrictEqual(input, copy);

// The bucket version and the sort version agree on many pseudo random arrays.
let seed = 12345;
const random = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
for (let run = 0; run < 200; run++) {
  const arr = Array.from({ length: 1 + Math.floor(random() * 30) }, () => Math.floor(random() * 8) - 3);
  const k = Math.floor(random() * 10);
  assert.deepStrictEqual(topKFrequent(arr, k), topKFrequentSorted(arr, k), JSON.stringify({ arr, k }));
}

// One big input still runs fast (O(n)).
const big = Array.from({ length: 200000 }, (_, i) => i % 1000);
assert.strictEqual(topKFrequent(big, 5).length, 5);

console.log("8. all checks passed");
