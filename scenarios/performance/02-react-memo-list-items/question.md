# React.memo list items

A list of 200 rows has a checkbox on each row. Today **every** row re-renders whenever anything changes in the parent: typing in the note box, or ticking a single row. Fix it so only the rows that really changed re-render.

## Requirements
1. Each row shows its label, a checkbox and a small **render counter** badge (how many times that row rendered).
2. Ticking a row re-renders **only that row** (its counter goes up by 1, all others stay the same).
3. Typing in the "Note" input (parent state that rows do not use) re-renders **no rows**.
4. The header shows how many rows are selected.
5. Do not break correctness: checkboxes must still toggle, and state must never be mutated.

## Expected behaviour
| Action | Row counters |
|---|---|
| First load | every row shows `1` (StrictMode may double this in dev) |
| Type `hello` in the note box | no counter changes |
| Tick row 3 | only row 3 goes `1` to `2` |
| Tick row 3 again | only row 3 goes `2` to `3` |

## Hints about what NOT to do
* Do not hide the problem with `useMemo` around the whole list.
* Do not mutate an item (`item.done = true`): memo compares references, so a mutated object looks "unchanged" and the row never updates.
