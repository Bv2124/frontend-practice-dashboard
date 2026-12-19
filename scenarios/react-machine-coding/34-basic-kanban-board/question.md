# Basic kanban board

Build a small kanban board with three columns: **To do**, **In progress** and **Done**.

## Requirements
1. Start with a few sample cards spread over the columns.
2. Each column shows its title, a **card count**, its cards and an "Add a card" form (text input plus button).
3. Submitting the form adds a card to **that column only**. Empty or whitespace-only titles are ignored. The input clears afterwards.
4. Each card has **left** and **right** buttons that move it to the neighbouring column. Left is disabled in the first column, right is disabled in the last.
5. Each card has a **delete** button.
6. Use a single source of truth (one array of cards). Columns are derived by filtering.
7. State is never mutated. Cards use stable ids as keys.
8. Accessibility: buttons have `aria-label`s such as "Move Write tests right", and columns are labelled regions.

## Expected behaviour
| Action | Result |
|---|---|
| Type "Write tests" in To do and press Enter | card appears at the end of To do, count goes up by 1 |
| Click right on a card in To do | card moves to In progress |
| Click delete on a Done card | card disappears, Done count goes down |
| Submit an empty form | nothing happens |

## Acceptance checklist
- [ ] Three columns with counts
- [ ] Add works per column and trims input
- [ ] Move left and right with disabled edges
- [ ] Delete works
- [ ] One flat cards array in state, columns derived
