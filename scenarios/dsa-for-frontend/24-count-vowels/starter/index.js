/**
 * Implement countVowels(str) and vowelBreakdown(str).
 * Read question.md for the rules. The demo at the bottom prints results.
 */

function countVowels(str) {
  // TODO: store the vowels in a Set.
  // TODO: loop over str (lower cased) and count the characters found in the Set.
  return undefined;
}

function vowelBreakdown(str) {
  // TODO: return an object such as { e: 1, a: 2 } with only vowels that occur.
  return undefined;
}

// ---------- demo (do not change) ----------
console.log('1. countVowels("hello world") (expect 3):', countVowels("hello world"));
console.log('2. countVowels("AEIOU") (expect 5):', countVowels("AEIOU"));
console.log('3. countVowels("rhythm") (expect 0):', countVowels("rhythm"));
console.log('4. countVowels("") (expect 0):', countVowels(""));
console.log('5. vowelBreakdown("Education"):', JSON.stringify(vowelBreakdown("Education")));
console.log('6. vowelBreakdown("xyz") (expect {}):', JSON.stringify(vowelBreakdown("xyz")));
