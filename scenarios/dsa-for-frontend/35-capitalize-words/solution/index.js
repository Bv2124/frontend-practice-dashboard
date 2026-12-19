/**
 * WHAT:  capitalizeWords(str) upper cases the first letter of every word and
 *        lower cases the rest, keeping all original whitespace.
 * WHY:   A tiny string task that checks regex basics, immutability of strings,
 *        and whether you notice edge cases (double spaces, empty input, Unicode).
 * HOW:
 *   1. Lower case the whole string so "hELLO" becomes "hello".
 *   2. Find every word start: the beginning of the string or a whitespace,
 *      followed by one non whitespace character.
 *   3. Replace each match with its upper case version. The whitespace part of the
 *      match has no upper case form, so it stays as it is.
 *   4. Return the new string (strings are immutable, the input is untouched).
 * EDGE CASES: empty string, leading / trailing / repeated whitespace, digits first,
 *             punctuation, emoji.
 * COMPLEXITY: O(n) time, O(n) space.
 */
import assert from "node:assert";

function capitalizeWords(str) {
  // STEP 1: normalise everything to lower case first.
  // Analogy: erase every capital on the class list, then write the right ones back.
  const lower = str.toLowerCase();

  // STEP 2: (^|\s) = start of string OR a whitespace. \S = the first real character.
  // The `u` flag makes \S match a whole code point (an emoji is not cut in half).
  // COMMON MISTAKE: split(/\s+/).join(" ") collapses tabs and repeated spaces.
  const wordStart = /(^|\s)\S/gu;

  // STEP 3: upper case every match. toUpperCase leaves whitespace untouched.
  // INTERVIEW TIP: say that the callback form of replace avoids a manual loop.
  return lower.replace(wordStart, (match) => match.toUpperCase());
}

// Second approach, shown for comparison. Splitting on ONE space keeps double spaces
// because they become empty words, and charAt(0) is safe on an empty word.
function capitalizeWordsSplit(str) {
  return str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

// ---------- demo and checks ----------
const show = (label, value) => console.log(label, JSON.stringify(value));
show('1. "hello world":', capitalizeWords("hello world"));
show('2. "hELLO wORLD":', capitalizeWords("hELLO wORLD"));
show("3. spaces kept:", capitalizeWords("  keep   my  spaces "));
show('4. "3 blind mice":', capitalizeWords("3 blind mice"));
show("5. punctuation:", capitalizeWords("it's a dog-friendly cafe"));
show('6. "":', capitalizeWords(""));

const cases = [
  ["hello world", "Hello World"],
  ["hELLO wORLD", "Hello World"],
  ["  keep   my  spaces ", "  Keep   My  Spaces "],
  ["3 blind mice", "3 Blind Mice"],
  ["it's a dog-friendly cafe", "It's A Dog-friendly Cafe"],
  ["", ""],
  ["a", "A"],
  ["A", "A"],
  ["   ", "   "],
  ["tab\tseparated\nwords", "Tab\tSeparated\nWords"],
  ["!wow so cool", "!wow So Cool"],
  ["😀 smile", "😀 Smile"],
  ["ALREADY LOUD", "Already Loud"],
];
for (const [input, expected] of cases) {
  assert.strictEqual(capitalizeWords(input), expected, JSON.stringify(input));
}

// The split based version agrees on every case that only uses plain spaces.
for (const [input, expected] of cases) {
  if (!/[\t\n]/.test(input)) {
    assert.strictEqual(capitalizeWordsSplit(input), expected, "split: " + JSON.stringify(input));
  }
}

// The input string is never changed (strings are immutable).
const original = "keep me";
capitalizeWords(original);
assert.strictEqual(original, "keep me");

console.log("7. all checks passed");
