/**
 * Implement transpose, rotateClockwise, rotateCounterClockwise and rotateInPlace.
 * Read question.md for the rules. The demo at the bottom prints results.
 */

function transpose(matrix) {
  // TODO: return [] for an empty matrix.
  // TODO: build a new matrix with cols rows and rows columns: result[c][r] = matrix[r][c].
  return undefined;
}

function rotateClockwise(matrix) {
  // TODO: transpose first, then reverse every row.
  return undefined;
}

function rotateCounterClockwise(matrix) {
  // TODO: transpose first, then reverse the order of the rows.
  return undefined;
}

function rotateInPlace(matrix) {
  // TODO: square matrices only. Swap matrix[i][j] with matrix[j][i] for j > i.
  // TODO: then reverse each row. Return the same matrix object.
  return undefined;
}

// ---------- demo (do not change) ----------
const show = (label, value) => console.log(label, JSON.stringify(value));
show("1. transpose 2x3 (expect [[1,4],[2,5],[3,6]]):", transpose([[1, 2, 3], [4, 5, 6]]));
show("2. clockwise 2x2 (expect [[3,1],[4,2]]):", rotateClockwise([[1, 2], [3, 4]]));
show("3. clockwise 2x3 (expect [[4,1],[5,2],[6,3]]):", rotateClockwise([[1, 2, 3], [4, 5, 6]]));
show("4. counter clockwise 2x2 (expect [[2,4],[1,3]]):", rotateCounterClockwise([[1, 2], [3, 4]]));
show("5. in place 3x3 (expect [[7,4,1],[8,5,2],[9,6,3]]):", rotateInPlace([[1, 2, 3], [4, 5, 6], [7, 8, 9]]));
show("6. empty (expect []):", transpose([]));
