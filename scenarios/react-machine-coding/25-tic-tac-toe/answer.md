# Tic-tac-toe

**Keep the minimum state (a history of boards and the current step) and derive everything else: whose turn it is, the winner, a draw.** History gives you undo and time travel for free.

## Analogy
Think of a **photo album of the game**. After each move you add a new photo (a copy of the board). Going back in time is just flipping to an earlier page. If you then make a different move, you tear out all the pages after that one and start a new branch.

## Key points
- `history`: array of boards. `step`: which board is on screen. Both in `useState` (or `useReducer`).
- Derived values: `squares`, `xIsNext` (`step % 2 === 0`), `result` (winner and line), `isDraw`. If you stored them you would have to keep them in sync.
- A move is **immutable**: copy the board, set the cell, append. `squares[i] = "X"` on the state array is the classic bug.
- Cut the future: `history.slice(0, step + 1)` before appending.
- `calculateWinner` is a pure function over a list of 8 line triples. It returns `{ player, line }` or `null`, so the UI can highlight the line.
- Guard clauses in the click handler: game over, or cell already taken.
- Accessibility: cells are real buttons with descriptive `aria-label`s; the status is a polite live region; the current history item has `aria-current="step"`.
- Complexity: winner check is constant (8 lines), each move copies 9 cells.

## What to say in the interview
"I store only the history of boards and the current step. Turn, winner and draw are derived each render by pure functions. A move copies the board, so history entries are never mutated, and I slice the history at the current step so playing after going back discards the old future. The winner function returns the line so I can highlight it. I would write unit tests for that pure function first."

## Common mistakes
- Mutating the board array in place, so history entries all change together.
- Storing `winner` or `xIsNext` in state and forgetting to update one.
- Not slicing the history when moving after a time travel.
- Allowing moves after the game ended, or overwriting an occupied cell.

## Common follow-up questions
- How would you generalise to an NxN board?
- How would you build a computer player (minimax)?
- How would you test it?
