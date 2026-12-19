# Drag-and-drop reorder list (native events)

Build a list of tasks that the user can reorder by dragging, using only the **native HTML5 drag and drop events** (no libraries).

## Requirements
1. Render at least 5 items from state. Each row is `draggable`.
2. While an item is dragged it looks faded (for example `opacity: .4`).
3. The row currently under the pointer shows a visible drop indicator (for example a blue top border).
4. Dropping an item on another row moves it to that position. The other rows shift, nothing is lost or duplicated.
5. Dropping on itself, or dragging out of the list and releasing, changes nothing and clears all highlights.
6. State is never mutated (create a new array).
7. Accessibility: every row has **Move up** and **Move down** buttons that do the same reorder. The first Up and the last Down are disabled.

## Expected behaviour
| Start order | Action | Result |
|---|---|---|
| A B C D E | drag **A** onto **C** | B C A D E |
| A B C D E | drag **E** onto **B** | A E B C D |
| A B C D E | drag **C** onto **C** | A B C D E |
| A B C D E | click **Move down** on **B** | A C B D E |

## Acceptance checklist
- [ ] Rows are draggable and the dragged row is faded
- [ ] Hovered target shows an indicator
- [ ] Drop reorders correctly (both downward and upward)
- [ ] Cancelled drags leave no stuck highlight
- [ ] Up and Down buttons work and are disabled at the edges

> Tip: no `dataTransfer` data is needed to reorder inside one component, but Firefox will not start a drag unless you call `event.dataTransfer.setData(...)`.
