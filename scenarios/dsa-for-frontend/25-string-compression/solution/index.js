/**
 * WHAT:  compress(str) does run length encoding ("aabcc" -> "a2b1c2").
 * WHY:   Tests a single pass over a string, careful boundaries (last run!),
 *        and string building without quadratic concatenation.
 * HOW:
 *   1. Remember the current character and how long its run is.
 *   2. When the next character differs, flush "char + count" to an array.
 *   3. Flush once more after the loop for the last run.
 *   4. Join, and keep the result only if it is shorter than the input.
 * EDGE CASES: empty string, single char, all different, one long run, runs over 9.
 * COMPLEXITY: O(n) time, O(n) space for the output pieces.
 */
import assert from "node:assert";

function compress(str) {
  // STEP 1: nothing to compress. This also protects str[0] below.
  if (str.length === 0) return str;

  const parts = [];
  let current = str[0];
  let count = 1;

  // STEP 2: start at index 1. Compare each character with the current run.
  for (let i = 1; i < str.length; i++) {
    if (str[i] === current) {
      count++; // same run keeps growing
    } else {
      // STEP 3: run ended, write it down and start a new run.
      parts.push(current + count);
      current = str[i];
      count = 1;
    }
  }

  // STEP 4: flush the LAST run. The loop never sees a "different" character after it.
  // COMMON MISTAKE: forgetting this line loses the final group ("aab" -> "a2").
  parts.push(current + count);

  // STEP 5: join once (no repeated += on a growing string).
  const compressed = parts.join("");

  // INTERVIEW TIP: say that compression can make a string longer ("abc" -> "a1b1c1").
  return compressed.length < str.length ? compressed : str;
}

// ---------- demo and checks ----------
console.log('1. compress("aabcccccaaa"):', compress("aabcccccaaa"));
console.log('2. compress("abc"):', compress("abc"));
console.log('3. compress("aabb"):', compress("aabb"));
console.log('4. compress("aaa"):', compress("aaa"));
console.log('5. compress(""):', JSON.stringify(compress("")));
console.log('6. compress("a"):', compress("a"));
console.log("7. compress 12 a:", compress("a".repeat(12)));

assert.strictEqual(compress("aabcccccaaa"), "a2b1c5a3");
assert.strictEqual(compress("abc"), "abc"); // a1b1c1 is longer
assert.strictEqual(compress("aabb"), "aabb"); // a2b2 has the same length
assert.strictEqual(compress("aaa"), "a3");
assert.strictEqual(compress(""), "");
assert.strictEqual(compress("a"), "a");
assert.strictEqual(compress("aa"), "aa"); // a2 is the same length
assert.strictEqual(compress("aaabb"), "a3b2");
assert.strictEqual(compress("baaaa"), "b1a4");
assert.strictEqual(compress("a".repeat(12)), "a12"); // multi digit count
assert.strictEqual(compress("aaaaaaaaaabb"), "a10b2");
assert.strictEqual(compress("aAaA"), "aAaA"); // case sensitive, no runs
assert.strictEqual(compress("  xx  "), "  xx  "); // spaces are characters too
assert.strictEqual(compress("a".repeat(100000)), "a100000");

console.log("8. all checks passed");
