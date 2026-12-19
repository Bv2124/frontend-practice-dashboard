# Textarea character counter

Build a "post a message" box with a live character counter and a soft limit of **140** characters.

## Requirements
1. A labelled `<textarea>` (controlled) and a counter showing **"N / 140"**, plus the word count.
2. The counter has three visual states, derived from the remaining characters:
   - normal: more than 20 characters left
   - warning (orange): 20 or fewer left
   - over (red): below zero, the text is too long. Show "X over the limit"
3. This is a **soft limit**: the user can keep typing past 140 (do not use `maxLength`), but **Post** is disabled while the text is empty (after trim) or over the limit.
4. **Post** adds the text to a "Posted" list below and clears the box. **Clear** empties the box.
5. Count characters the way a user sees them: an emoji counts as **1**, not 2.
6. Accessibility: `aria-describedby` links the textarea to the counter, `aria-invalid` is set when over, and a polite live region announces "N characters left" only when 20 or fewer remain (not on every keystroke).

## Expected behaviour
| Text | Counter | State |
|---|---|---|
| (empty) | 0 / 140 | normal, Post disabled |
| 100 characters | 100 / 140 | normal |
| 125 characters | 125 / 140 | warning, "15 characters left" |
| 150 characters | 150 / 140, "10 over the limit" | over, Post disabled |
| `Hi 😀` | 4 / 140 | normal |

## Acceptance checklist
- [ ] Controlled textarea, counts derived (no separate count state)
- [ ] Three states with correct thresholds
- [ ] Post and Clear behave correctly
- [ ] Emoji counted as one character
- [ ] Describedby, invalid and live region present
