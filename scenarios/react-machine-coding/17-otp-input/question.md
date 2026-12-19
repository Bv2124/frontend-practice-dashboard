# OTP input

Build a **6-digit one-time-password** field made of six single-character boxes.

The correct demo code is **`246810`** (hard-code it in the component).

## Requirements
1. Six boxes, each holds one digit. Only digits `0-9` are accepted, letters are ignored.
2. Typing a digit moves focus to the next box automatically.
3. **Backspace** in an empty box moves focus to the previous box and clears it.
4. **Left / Right arrow keys** move focus between boxes.
5. **Pasting** `246810` (or any string containing digits) fills the boxes from the focused one and focuses the last filled box. Extra characters beyond six are dropped.
6. Focusing a box selects its content so typing replaces it.
7. **Verify** is disabled until all six boxes are filled. After clicking it show `Code verified` (green) or `Wrong code, try again` (red).
8. Editing any box hides the result message. **Clear** empties everything and focuses the first box.
9. Each box has an `aria-label` such as `Digit 3 of 6`.

## Acceptance checklist
- [ ] The first box is focused on load.
- [ ] Typing `2`, `4`, `6` fills three boxes and focus sits on box 4.
- [ ] Typing a letter does nothing.
- [ ] Backspace on empty box 4 jumps back to box 3 and clears it.
- [ ] Arrow keys move the focus left and right.
- [ ] Pasting `246810` into any box fills all six; **Verify** becomes enabled.
- [ ] **Verify** with `246810` shows `Code verified`; with `111111` shows `Wrong code, try again`.
- [ ] **Clear** resets all boxes and focuses box 1.
