/**
 * Valid parentheses
 * Read question.md first. Fill in the function, then press Run.
 * The demo at the bottom prints your result next to the expected result.
 */

function isValid(s) {
  // TODO: create a stack (array) for opening brackets.
  // TODO: push openers; on a closer, pop and check that it matches.
  // TODO: after the loop, return true only if the stack is empty.
  return undefined;
}

// ---------- demo (do not change) ----------
console.log("1. simple pair:", JSON.stringify(isValid("()")), "| expect", JSON.stringify(true));
console.log("2. three types:", JSON.stringify(isValid("()[]{}")), "| expect", JSON.stringify(true));
console.log("3. nested:", JSON.stringify(isValid("{[]}")), "| expect", JSON.stringify(true));
console.log("4. wrong type:", JSON.stringify(isValid("(]")), "| expect", JSON.stringify(false));
console.log("5. wrong order:", JSON.stringify(isValid("([)]")), "| expect", JSON.stringify(false));
console.log("6. empty string:", JSON.stringify(isValid("")), "| expect", JSON.stringify(true));
console.log("7. only an opener:", JSON.stringify(isValid("(")), "| expect", JSON.stringify(false));
console.log("8. only a closer:", JSON.stringify(isValid(")")), "| expect", JSON.stringify(false));
console.log("9. two openers:", JSON.stringify(isValid("((")), "| expect", JSON.stringify(false));
console.log("10. other characters ignored:", JSON.stringify(isValid("(a[b]c)")), "| expect", JSON.stringify(true));
console.log("11. closer first:", JSON.stringify(isValid(")(")), "| expect", JSON.stringify(false));
