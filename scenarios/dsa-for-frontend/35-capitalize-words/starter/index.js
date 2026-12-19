/**
 * Implement capitalizeWords(str).
 * Read question.md for the rules. The demo at the bottom prints results.
 */

function capitalizeWords(str) {
  // TODO: lower case the whole string first (fixes "hELLO" into "hello").
  // TODO: upper case the first letter of every word.
  //       Hint: a word starts at the beginning or right after whitespace -> /(^|\s)\S/gu
  // TODO: keep the original whitespace exactly as it was.
  return undefined;
}

// ---------- demo (do not change) ----------
const show = (label, value) => console.log(label, JSON.stringify(value));
show('1. "hello world" (expect "Hello World"):', capitalizeWords("hello world"));
show('2. "hELLO wORLD" (expect "Hello World"):', capitalizeWords("hELLO wORLD"));
show('3. spaces kept (expect "  Keep   My  Spaces "):', capitalizeWords("  keep   my  spaces "));
show('4. "3 blind mice" (expect "3 Blind Mice"):', capitalizeWords("3 blind mice"));
show('5. punctuation (expect "It\'s A Dog-friendly Cafe"):', capitalizeWords("it's a dog-friendly cafe"));
show('6. "" (expect ""):', capitalizeWords(""));
