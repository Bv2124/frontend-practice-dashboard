/**
 * Implement topKFrequent(nums, k).
 * Read question.md for the rules. The demo at the bottom prints results.
 */

function topKFrequent(nums, k) {
  // TODO: count each value with a Map (value -> count).
  // TODO: simple version: sort the [value, count] pairs by count descending and slice(0, k).
  // TODO: O(n) version: buckets[count] = list of values, then walk the buckets from high to low.
  // TODO: handle k <= 0, an empty array, and k bigger than the number of distinct values.
  return undefined;
}

// ---------- demo (do not change) ----------
const show = (label, value) => console.log(label, JSON.stringify(value));
show("1. [1,1,1,2,2,3] k=2 (expect [1,2]):", topKFrequent([1, 1, 1, 2, 2, 3], 2));
show("2. [4] k=1 (expect [4]):", topKFrequent([4], 1));
show("3. [5,3,5,3,7] k=2 (expect [5,3]):", topKFrequent([5, 3, 5, 3, 7], 2));
show("4. [1,2,3] k=5 (expect [1,2,3]):", topKFrequent([1, 2, 3], 5));
show("5. [1,2,2] k=0 (expect []):", topKFrequent([1, 2, 2], 0));
show("6. [] k=3 (expect []):", topKFrequent([], 3));
show("7. [-1,-1,0,0,0] k=1 (expect [0]):", topKFrequent([-1, -1, 0, 0, 0], 1));
