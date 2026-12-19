# Multi-select dropdown with chips

Build a custom dropdown where the user can pick **several** options. Selected options appear as removable chips.

## Requirements
1. A trigger box shows the selected values as **chips** (or the placeholder "Select skills" when empty).
2. Clicking the trigger opens or closes a list of options.
3. Clicking an option toggles it. Selected options show a check mark. The list stays open so you can pick more.
4. Each chip has an **x** button that removes only that value. Removing a chip must not open or close the list.
5. Clicking outside the component closes the list. `Escape` closes it too.
6. Keyboard: with the list open, `ArrowDown` / `ArrowUp` move the highlighted option, `Enter` or `Space` toggles it.
7. Accessibility: `role="combobox"`, `role="listbox"` with `aria-multiselectable="true"`, options with `aria-selected`.
8. Use at least 8 options (e.g. React, TypeScript, CSS, Node, GraphQL, Testing, Accessibility, Performance).

## Expected behaviour
| Action | Result |
|---|---|
| Click trigger | list opens |
| Click "React" then "CSS" | two chips, both rows show a check, list still open |
| Click x on the "React" chip | chip gone, "React" unchecked |
| Click on the page background | list closes, chips stay |

## Acceptance checklist
- [ ] Multiple values can be selected and unselected
- [ ] Chips reflect state and are removable
- [ ] Outside click and Escape close the list (and the listener is removed on cleanup)
- [ ] Arrow, Enter and Space keys work
- [ ] State is never mutated
