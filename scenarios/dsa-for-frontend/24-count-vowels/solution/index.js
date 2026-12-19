/**
 * WHAT:  countVowels(str) and vowelBreakdown(str), case insensitive.
 * WHY:   A classic warm-up. Interviewers watch for Set usage, case handling,
 *        empty input and clean, readable code.
 * HOW:
 *   1. Build a Set of the five vowels.
 *   2. Walk the string once with for...of.
 *   3. Lower case each character and check the Set.
 *   4. Count (or tally per vowel).
 * EDGE CASES: empty string, no vowels, upper case, digits, spaces, the letter y.
 * COMPLEXITY: O(n) time, O(1) extra space (the vowel set has a fixed size).
 */
import assert from "node:assert";

// STEP 1: the vowel list lives outside the function so it is built only once.
// Analogy: the bouncer's short guest list.
const VOWELS = new Set(["a", "e", "i", "o", "u"]);

function countVowels(str) {
  let count = 0;

  // STEP 2: for...of walks real characters (safe for emoji too).
  for (const ch of str) {
    // INTERVIEW TIP: mention that a Set lookup is O(1), so the whole loop stays O(n).
    // STEP 3: lower case so 'A' and 'a' are treated the same.
    if (VOWELS.has(ch.toLowerCase())) {
      count++;
    }
  }
  return count;
}

// A regex one-liner, shown for the interview:
//   (str.match(/[aeiou]/gi) || []).length
// COMMON MISTAKE: without `|| []` this throws when match returns null.

function vowelBreakdown(str) {
  // STEP 4: same loop, but tally each vowel in an object.
  const result = {};
  for (const ch of str) {
    const lower = ch.toLowerCase();
    if (VOWELS.has(lower)) {
      result[lower] = (result[lower] || 0) + 1;
    }
  }
  return result;
}

// ---------- demo and checks ----------
console.log('1. countVowels("hello world"):', countVowels("hello world"));
console.log('2. countVowels("AEIOU"):', countVowels("AEIOU"));
console.log('3. countVowels("rhythm"):', countVowels("rhythm"));
console.log('4. countVowels(""):', countVowels(""));
console.log('5. vowelBreakdown("Education"):', JSON.stringify(vowelBreakdown("Education")));
console.log('6. vowelBreakdown("xyz"):', JSON.stringify(vowelBreakdown("xyz")));

assert.strictEqual(countVowels("hello world"), 3);
assert.strictEqual(countVowels("AEIOU"), 5);
assert.strictEqual(countVowels("aEiOu"), 5);
assert.strictEqual(countVowels("rhythm"), 0); // no a e i o u
assert.strictEqual(countVowels("sky"), 0); // y is not a vowel here
assert.strictEqual(countVowels(""), 0);
assert.strictEqual(countVowels("a"), 1);
assert.strictEqual(countVowels("123 !? ..."), 0);
assert.strictEqual(countVowels("Frontend Interview 2026"), 6);
assert.strictEqual(countVowels("aaaa".repeat(10000)), 40000);
assert.strictEqual(countVowels("a😀e"), 2); // emoji is one character for for...of

// Same result as the regex one-liner.
const text = "The quick brown fox jumps over the lazy dog";
assert.strictEqual(countVowels(text), (text.match(/[aeiou]/gi) || []).length);

assert.deepStrictEqual(vowelBreakdown("Education"), { e: 1, u: 1, a: 1, i: 1, o: 1 });
assert.deepStrictEqual(vowelBreakdown("banana"), { a: 3 });
assert.deepStrictEqual(vowelBreakdown("xyz"), {});
assert.deepStrictEqual(vowelBreakdown(""), {});

console.log("7. all checks passed");
