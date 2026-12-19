# Todo app (local state)

Build a small todo list. All data lives in React state only (no API, no storage).

## Requirements
1. A text input and an **Add** button. Pressing **Enter** in the input also adds the todo (use a `<form>`).
2. Text is trimmed. An empty or whitespace only text is **not** added. After adding, the input is cleared.
3. Each todo has a checkbox to mark it done (done todos are shown with a line through) and a **Delete** button.
4. Three filter buttons: **All**, **Active**, **Completed**. The selected one looks pressed.
5. Show how many todos are still active, for example `2 items left`. Use the singular `1 item left` when it is one.
6. When the visible list is empty, show a friendly message instead of an empty box.
7. Do not mutate state, and give every list item a stable `key` (not the array index).

## Expected behaviour
| Action | Result |
|---|---|
| Type `Buy milk` and press Enter | New todo appears, input is empty |
| Type `   ` and click Add | Nothing is added |
| Tick the checkbox of a todo | Line through, "items left" goes down by one |
| Click **Completed** | Only done todos are listed |
| Click **Delete** on a todo | It disappears from every filter |

## Acceptance checklist (click through it in the preview)
- [ ] Add a todo with the button and another with Enter
- [ ] An empty or spaces only todo is ignored
- [ ] Toggle a todo done and back to active
- [ ] Delete a todo
- [ ] All, Active and Completed show the right items
- [ ] The counter shows `1 item left` (singular) and `N items left` correctly
- [ ] An empty state message appears (for example Completed with nothing done)
