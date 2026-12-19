/**
 * Implement charFrequency(str) and mostFrequentChar(str).
 * Read question.md for the rules. The demo at the bottom prints results.
 */

function charFrequency(str) {
  // TODO: create an empty object as the counter.
  // TODO: loop with for...of and do counts[ch] = (counts[ch] || 0) + 1.
  return undefined;
}

function mostFrequentChar(str) {
  // TODO: count first, then pick the character with the highest count.
  // TODO: on a tie the character seen first in the string wins. Empty string -> null.
  return undefined;
}

// ---------- demo (do not change) ----------
const show = (label, value) => console.log(label, JSON.stringify(value));
show('1. "hello" (expect {h:1,e:1,l:2,o:1}):', charFrequency("hello"));
show('2. "aAa" (expect {a:2,A:1}):', charFrequency("aAa"));
show('3. "a b a" (expect {a:2," ":2,b:1}):', charFrequency("a b a"));
show('4. "" (expect {}):', charFrequency(""));
show('5. most frequent in "hello" (expect "l"):', mostFrequentChar("hello"));
show('6. most frequent in "abab" (expect "a"):', mostFrequentChar("abab"));
show('7. most frequent in "" (expect null):', mostFrequentChar(""));
