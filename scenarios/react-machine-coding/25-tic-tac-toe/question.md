# Tic-tac-toe

Build a two-player tic-tac-toe game with **move history** (time travel).

## Requirements
1. A 3x3 board of buttons. **X** always starts; players alternate.
2. A status line: `Next player: X`, `Winner: O` or `Draw`.
3. Clicking a taken cell does nothing. After the game ends (winner) no more moves are allowed.
4. When someone wins, highlight the three winning cells.
5. A **history list** below: `Go to game start`, `Go to move #1`, ... Clicking an entry shows the board as it was and sets the turn accordingly. The current entry is marked (`aria-current="step"`).
6. If you go back and play a different move, the "future" moves are discarded.
7. **Restart** resets everything.
8. Each cell button has an accessible name (for example `Row 1, column 2, empty` or `... X`).

## Examples
| Moves clicked (cell index) | Result |
|---|---|
| 0, 3, 1, 4, 2 | `Winner: X` (top row highlighted) |
| 0, 1, 2, 4, 3, 5, 7, 6, 8 | `Draw` |
| 0, 1, then **Go to move #1** | board shows only the X, `Next player: O` |

## Acceptance checklist
- [ ] Empty board, `Next player: X`, history shows only `Go to game start`.
- [ ] Alternating clicks place X, then O.
- [ ] Clicking an occupied cell changes nothing.
- [ ] A winning line turns the status to `Winner: X` and highlights the cells; further clicks are ignored.
- [ ] A full board without a winner shows `Draw`.
- [ ] **Go to move #2** restores that position and the right next player.
- [ ] Playing a new move after going back removes the later history entries.
- [ ] **Restart** clears the board and history.
