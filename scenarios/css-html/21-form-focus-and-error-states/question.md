# Form focus and error states

A sign up form is already in the HTML (name, email, age, a disabled field). Add the CSS for the interactive states, **without JavaScript** (use the browser's built in validation and pseudo classes).

| State | Requirement |
|---|---|
| Default field | `1px` grey border, `6px` radius, `8px 10px` padding, full width |
| Keyboard focus | Visible `3px` blue outline with `2px` offset on `:focus-visible`. The default outline must not disappear for keyboard users. |
| Focus inside a group | `.field:focus-within label` turns blue |
| Invalid after interaction | Red border and light red background on `:user-invalid`. Not on first load. |
| Error message | `.error` is hidden. It appears (red text with a "!" icon via `::before`) only when its input is `:user-invalid`. |
| Valid after interaction | Green border on `:user-valid` |
| Disabled | Grey background, `not-allowed` cursor |
| Submit button | Blue, darker on hover, a focus ring on `:focus-visible` |

Try: click the email field and leave it empty (nothing yet), type `abc` and tab away (error), then type a real address (green).

Rules: edit `styles.css` only. Error text must be real text in the HTML (it is), not only colour.
