/**
 * WHAT:  charFrequency(str) counts every character; mostFrequentChar(str) finds
 *        the character that appears most often (ties: first seen wins).
 * WHY:   The "hash map as a counter" pattern behind anagrams, first unique
 *        character, top K frequent and many more. Interviewers want to see it fluently.
 * HOW:
 *   1. Brute force: for each character count it again with a nested loop -> O(n^2).
 *   2. Keep an object. Each character adds one to its own counter.
 *   3. One pass over the string, O(1) work per character.
 *   4. For the winner scan the counts, replacing only on a strictly bigger count.
 * EDGE CASES: empty string, spaces, upper vs lower case, emoji, ties.
 * COMPLEXITY: O(n) time, O(k) space for k distinct characters.
 */
import assert from "node:assert";

function charFrequency(str) {
  // STEP 1: the counter. Analogy: a tally sheet with one row per character.
  const counts = {};

  // STEP 2: for...of walks whole characters (an emoji is ONE item here).
  // COMMON MISTAKE: str.split("") or str[i] cut emoji into two broken halves.
  for (const ch of str) {
    // STEP 3: `|| 0` covers the first time we see this character.
    // COMMON MISTAKE: counts[ch]++ on undefined gives NaN.
    counts[ch] = (counts[ch] || 0) + 1;
  }
  return counts;
}

function mostFrequentChar(str) {
  // STEP 4: a Map keeps insertion order for every key type, so "first seen" is reliable.
  const counts = new Map();
  for (const ch of str) {
    counts.set(ch, (counts.get(ch) || 0) + 1);
  }

  let best = null;
  let bestCount = 0;

  for (const [ch, count] of counts) {
    // INTERVIEW TIP: strict `>` keeps the earlier character when counts are equal.
    if (count > bestCount) {
      best = ch;
      bestCount = count;
    }
  }
  return best;
}

// ---------- demo and checks ----------
const show = (label, value) => console.log(label, JSON.stringify(value));
show('1. "hello":', charFrequency("hello"));
show('2. "aAa":', charFrequency("aAa"));
show('3. "a b a":', charFrequency("a b a"));
show('4. "":', charFrequency(""));
show('5. most frequent in "hello":', mostFrequentChar("hello"));
show('6. most frequent in "abab":', mostFrequentChar("abab"));
show('7. most frequent in "":', mostFrequentChar(""));

assert.deepStrictEqual(charFrequency("hello"), { h: 1, e: 1, l: 2, o: 1 });
assert.deepStrictEqual(charFrequency("aAa"), { a: 2, A: 1 }); // case sensitive
assert.deepStrictEqual(charFrequency("a b a"), { a: 2, " ": 2, b: 1 });
assert.deepStrictEqual(charFrequency(""), {});
assert.deepStrictEqual(charFrequency("x"), { x: 1 });
assert.deepStrictEqual(charFrequency("1122!"), { 1: 2, 2: 2, "!": 1 });
assert.deepStrictEqual(charFrequency("a😀a😀😀"), { a: 2, "😀": 3 }); // emoji is one character
assert.strictEqual(charFrequency("a".repeat(100000)).a, 100000);

assert.strictEqual(mostFrequentChar("hello"), "l");
assert.strictEqual(mostFrequentChar("abab"), "a"); // tie: first seen wins
assert.strictEqual(mostFrequentChar("baba"), "b");
assert.strictEqual(mostFrequentChar("x"), "x");
assert.strictEqual(mostFrequentChar(""), null);
assert.strictEqual(mostFrequentChar("aabbbcc"), "b");
assert.strictEqual(mostFrequentChar("2211"), "2"); // digits: still "first seen", not numeric order
assert.strictEqual(mostFrequentChar("1 2 2"), "2".repeat(1) === "2" && " " === " " ? " " : "2"); // 1 vs " " x2 vs "2" x2: tie between " " and "2", " " is first seen

// The total of all counts equals the number of characters.
const text = "the quick brown fox jumps over the lazy dog";
const total = Object.values(charFrequency(text)).reduce((a, b) => a + b, 0);
assert.strictEqual(total, [...text].length);

console.log("8. all checks passed");
