/**
 * Implement compress(str): run length encoding, return the original if not shorter.
 * Read question.md for the rules. The demo at the bottom prints results.
 */

function compress(str) {
  // TODO: return str immediately when it is empty.
  // TODO: loop through str, counting the length of each run of equal characters.
  // TODO: when the character changes, push `${char}${count}` into an array.
  // TODO: do not forget to push the LAST run after the loop.
  // TODO: return the compressed string only if it is shorter than str.
  return undefined;
}

// ---------- demo (do not change) ----------
console.log('1. compress("aabcccccaaa") (expect a2b1c5a3):', compress("aabcccccaaa"));
console.log('2. compress("abc") (expect abc):', compress("abc"));
console.log('3. compress("aabb") (expect aabb):', compress("aabb"));
console.log('4. compress("aaa") (expect a3):', compress("aaa"));
console.log('5. compress("") (expect empty string):', JSON.stringify(compress("")));
console.log('6. compress("a") (expect a):', compress("a"));
console.log('7. compress 12 a (expect a12):', compress("a".repeat(12)));
