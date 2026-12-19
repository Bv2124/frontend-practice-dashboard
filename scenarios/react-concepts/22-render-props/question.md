# Render props

Share stateful logic between components by letting the **consumer decide what to render**.

## Requirements
1. `MouseTracker` tracks the mouse position inside its own box (`onMouseMove`) and exposes `{ x, y }` through a **`render` prop** (a function). It renders no UI of its own besides the tracking area.
2. `Toggle` keeps an `on` boolean and exposes `{ on, toggle }` through **children as a function**: `<Toggle>{({ on, toggle }) => ...}</Toggle>`.
3. In `App`, use `MouseTracker` twice with two different UIs: one shows text `x, y`, the other moves a dot to the pointer. Use `Toggle` once to show / hide a details panel.
4. Write the same `MouseTracker` logic as a hook (`useMouse`) in the answer or in a comment, to compare.

## Expected behaviour
| Action | Result |
|---|---|
| Move the mouse in the first box | Text shows `x: 120, y: 45` (box coordinates) |
| Move the mouse in the second box | A dot follows the pointer |
| Click **Show details** | Panel appears and the button says **Hide details** |

> The key idea is inversion of control: the component owns the **state and behaviour**, the caller owns the **markup**.
