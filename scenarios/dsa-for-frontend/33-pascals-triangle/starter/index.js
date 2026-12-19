/**
 * Implement pascalTriangle(numRows) and getRow(rowIndex).
 * Read question.md for the rules. The demo at the bottom prints results.
 */

function pascalTriangle(numRows) {
  // TODO: throw RangeError for negative or non integer input.
  // TODO: row 0 is [1]. Every next row starts and ends with 1.
  // TODO: inner values: row[j] = previousRow[j - 1] + previousRow[j].
  return undefined;
}

function getRow(rowIndex) {
  // TODO: keep ONE array [1]. For each new row, add a 1 at the end,
  // TODO: then update inner values from right to left: row[j] += row[j - 1].
  return undefined;
}

// ---------- demo (do not change) ----------
const show = (label, value) => console.log(label, JSON.stringify(value));
show("1. one row (expect [[1]]):", pascalTriangle(1));
show("2. five rows:", pascalTriangle(5));
show("3. zero rows (expect []):", pascalTriangle(0));
show("4. getRow(0) (expect [1]):", getRow(0));
show("5. getRow(4) (expect [1,4,6,4,1]):", getRow(4));
console.log("6. getRow(30)[15] (expect 155117520):", (getRow(30) || [])[15]);
