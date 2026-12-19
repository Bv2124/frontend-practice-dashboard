# Accessible button, label and image alt

The page below works with a mouse but fails for keyboard and screen reader users. Fix `index.html` (and `styles.css` where needed) so that it passes a basic accessibility check.

| Problem in the starter | Expected fix |
|---|---|
| "Subscribe" is a `<div class="btn">` | A real `<button type="submit">` (focusable, Enter and Space work) |
| The email input has only a `placeholder` | A `<label for="email">` linked to `id="email"`; keep the placeholder as an example only |
| The checkbox text is a `<span>` next to the input | The checkbox is inside or linked to a `<label>` so clicking the text toggles it |
| The product photo has no `alt` | A descriptive `alt` ("Red running shoe, side view") |
| The decorative divider image has no `alt` | `alt=""` (empty on purpose) |
| The close icon button shows only "X" with no name | `aria-label="Close newsletter box"` and the icon is `aria-hidden="true"` |
| The CSS has `outline: none` on buttons and inputs | Replace it with a visible `:focus-visible` ring |
| The help text for the email is plain text | Linked with `aria-describedby` |

Rules:
* Prefer native HTML over ARIA. Use ARIA only where HTML has no answer (the icon button name).
* Keep the same look.
* Keyboard check: Tab through the page, every control is reachable, has a visible ring, and can be activated with Enter or Space.
