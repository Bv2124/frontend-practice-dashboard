# Password strength meter with show/hide

Build a password field with a live strength meter and a visibility toggle.

## Requirements
1. A password input (starts hidden, `type="password"`) with a **Show / Hide** button that toggles the text.
2. Five rules are checked live and displayed as a checklist (tick when passed):
   - at least 8 characters
   - a lowercase letter
   - an uppercase letter
   - a number
   - a symbol (anything that is not a letter or digit)
3. **Score** = number of rules passed (0 to 5). Show a meter with 5 segments, coloured by score, and a label.
4. Labels: empty -> "Enter a password", score 1 to 2 -> **Weak**, 3 -> **Fair**, 4 -> **Good**, 5 -> **Strong**.
5. The score and rules are derived from the password (not separate state).
6. Accessibility: the toggle has `aria-pressed`, the label is announced politely (`aria-live`), the input has a real `<label>`.

## Expected behaviour
| Password | Score | Label |
|---|---|---|
| (empty) | 0 | Enter a password |
| `abc` | 1 | Weak |
| `abcdefgh` | 2 | Weak |
| `Abcdefg1` | 4 | Good |
| `Abcdef1!` | 5 | Strong |

## Acceptance checklist
- [ ] Typing updates the meter and checklist instantly
- [ ] Show / Hide toggles the input type without losing the value
- [ ] No extra state for score or label
- [ ] The toggle button does not submit a form (`type="button"`)
