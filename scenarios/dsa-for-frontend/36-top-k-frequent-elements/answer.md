# Top K frequent elements

**Count every value with a hash map, then pick the k values with the biggest counts.** Sorting the counts costs O(n log n); bucketing values by their count brings it down to O(n).

## Analogy
A class voting for a trip. First everyone's vote is tallied (the map). Then the teacher puts the names on shelves labelled "1 vote", "2 votes", "3 votes" (the buckets) and reads the shelves from the top until she has read out k names.

## Key points
- Step 1, counting, is O(n) with a `Map`. A `Map` keeps insertion order, which gives the "first seen wins" tie rule for free.
- **Sort solution**: `[...counts].sort((a, b) => b[1] - a[1]).slice(0, k)`. Simple, O(n log n). `Array.prototype.sort` is stable in modern JS, so ties keep first seen order.
- **Bucket solution**: a value can occur at most `n` times, so `buckets` has length `n + 1`. `buckets[c]` holds the values with count `c`. Scan from `n` down to 1.
- **Heap solution**: keep a min heap of size k, O(n log k). Best when k is small and n is huge, but JS has no built in heap.
- Space is O(n) for the map and buckets.
- Use `Map`, not an object: number keys in objects become strings and get reordered.

## What to say in the interview
"First I count the values in a Map, O(n). The quick answer is to sort the entries by count and take k, which is O(n log n). To get O(n) I note that a count is at most n, so I make n plus one buckets indexed by count, drop each value in its bucket, and read the buckets from the highest count down until I have k values. A Map keeps insertion order so ties are resolved by first appearance."

## Common mistakes
- Using a plain object: keys turn into strings, so the output would be strings instead of numbers.
- Sorting the original `nums` instead of the counts.
- Forgetting `k` larger than the number of distinct values (the result must not contain `undefined`).
- Creating buckets of size `k` instead of size `n + 1`.
- Mutating the input array.

## Common follow-up questions
- Min heap version and its complexity?
- Top K words by frequency, ties alphabetical?
- Streaming data that does not fit in memory (count-min sketch)?
