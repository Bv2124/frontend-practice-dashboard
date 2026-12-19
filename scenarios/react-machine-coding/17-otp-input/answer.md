# OTP input

**An OTP input is an array of single-character controlled inputs plus focus management.** State holds the digits; refs are used only to move focus.

## Analogy
Think of a **row of mailboxes** with one letter slot each. When you drop a letter in box 3 you walk to box 4. If you want to take a letter back out you walk left. A paste is a postman dumping a whole bundle starting at your current box.

## Key points
- State: `digits` is an array of length 6. Updates are immutable (`map` or copy then assign).
- Focus is a side effect on the DOM, so it uses **refs** (`useRef([])` holding the six inputs), not state.
- `onChange`: sanitise (`/\D/g`), keep the last char, move focus forward only if a digit was entered.
- `onKeyDown`: Backspace on an empty box goes back, arrows move focus.
- `onPaste`: `preventDefault`, sanitise, distribute digits from the current index, focus the last one.
- `onFocus` selects the text so overtyping works.
- Accessibility: group with `role="group"` and a label, an `aria-label` per box, `inputMode="numeric"` for the phone keypad, `autoComplete="one-time-code"` on the first box for SMS auto-fill.
- Verification is derived from the digits (`digits.join("")`) and compared on click.

## What to say in the interview
"I model the code as an array of six strings and render controlled inputs. Moving focus is imperative, so I keep refs in an array and call focus after state updates. I sanitise to digits in onChange, handle Backspace and arrows in onKeyDown, and spread pasted text over the boxes. I add aria-labels and inputMode numeric. The real check would happen on the server, never in the client."

## Common mistakes
- Storing the code as one string and trying to map it to boxes with index math everywhere.
- Using `maxLength={1}` and forgetting that paste then only inserts one character.
- Not stripping non-digits, so `e` or `-` slips in.
- Calling `focus()` on a ref that is `null` (guard with `?.`).
- Comparing the secret in the browser in a real app.

## Common follow-up questions
- How do you support SMS auto-fill?
- How would you add a resend timer?
- How would you auto-submit when the last digit is typed?
