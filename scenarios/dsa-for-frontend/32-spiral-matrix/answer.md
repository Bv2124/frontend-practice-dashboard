# Spiral matrix

**Walk the border of the matrix in order (right, down, left, up), shrink the four boundaries after each side, and repeat until they cross.** Every element is visited exactly once.

## Analogy
Peeling an **orange in one strip**: you go around the outside, then the next ring inside, until nothing is left.

## Key points
- Boundaries: `top`, `bottom`, `left`, `right`. After a side is read, move that boundary inwards (`top++`, `right--`, `bottom--`, `left++`).
- Loop while `top <= bottom && left <= right`.
- After reading the top row and the right column, the **bottom row** and **left column** need their own guards (`top <= bottom`, `left <= right`). Without them a leftover single row or column is read a second time.
- Works for any rectangle, not only squares.
- Time O(rows * cols) because each cell is read once. Extra space O(1) besides the output.

## What to say in the interview
"I keep four boundaries. In each round I read the top row left to right, the right column top to bottom, then the bottom row right to left and the left column bottom to top, moving each boundary inwards after its side. Before the last two sides I check that rows or columns remain, so a single row or column is not read twice. It is O(rows times cols) time."

## Common mistakes
- Missing the guards, so the middle row or column is read twice.
- Reading `matrix[0].length` on an empty matrix.
- Using `<` instead of `<=` in the main condition and skipping the last row or column.
- Mixing up row and column indexes.

## Common follow-up questions
- Spiral matrix II: fill an n x n matrix in spiral order?
- Using a visited matrix and a direction array?
- Reading in diagonal order?
