/**
 * WHAT:  A table of loose equality (==) comparisons and their results.
 * WHY:   Checks that you know the abstract equality rules, not just "use ===".
 * HOW:
 *   1. null and undefined equal only each other.
 *   2. string / boolean vs number: convert to number.
 *   3. object vs primitive: convert the object to a primitive first.
 * EDGE CASES: NaN, non-transitivity, relational operators.
 */

// STEP 1: every row is [what we wrote, result]. The comparison runs when the row is created.
// Analogy: translate both sides into the same language, then compare.
const rows = [
  ["1 == '1'", 1 == "1"],
  ["0 == ''", 0 == ""],
  ["0 == '0'", 0 == "0"],
  // COMMON MISTAKE: assuming == is transitive. Two strings are compared as strings.
  ["'' == '0'", "" == "0"],
  ["null == undefined", null == undefined],
  ["null == 0", null == 0],
  ["null >= 0", null >= 0],
  ["NaN == NaN", NaN == NaN],
  ["false == 'false'", false == "false"],
  ["[] == false", [] == false],
  ["[] == ![]", [] == ![]],
  ["[1] == 1", [1] == 1],
  ["({}) == '[object Object]'", {} == "[object Object]"],
];

// STEP 2: print the table.
rows.forEach(([label, result], index) => {
  console.log(index + 1 + ". " + label + " -> " + result);
});

// STEP 3: the strict operator never converts, so the same pairs are boring.
// INTERVIEW TIP: say "I use === by default, and == null to check null or undefined".
console.log("14. 1 === '1' ->", 1 === "1");
console.log("15. x == null for undefined ->", undefined == null);
