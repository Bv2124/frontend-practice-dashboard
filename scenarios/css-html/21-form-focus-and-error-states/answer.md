# Form focus and error states

**Form states are the visual feedback for focus, validity and disabled controls.** Good ones are visible to keyboard users, appear at the right moment, and never rely on colour alone.

## Analogy
A traffic marshal: **focus** = the torch pointing at where you are, **error** = the marshal tells you why you cannot go, **valid** = a thumbs up, but only after you actually tried.

## Key points
| Pseudo class | Matches |
|---|---|
| `:focus` | focused by any means (mouse click included) |
| `:focus-visible` | focused when the browser thinks a ring helps (keyboard) |
| `:focus-within` | an ancestor of the focused element, e.g. highlight the label or group |
| `:invalid` / `:valid` | current validity, **also on load** |
| `:user-invalid` / `:user-valid` | validity **after the user interacted** (modern browsers) |
| `:disabled`, `:required`, `:placeholder-shown` | self explanatory |

- Do not use `outline: none` without a replacement: it breaks keyboard navigation (WCAG 2.4.7).
- `:invalid` makes an empty required field red the moment the page loads. Use `:user-invalid`, or the fallback `input:not(:placeholder-shown):invalid` (needs a `placeholder=" "`).
- Show messages with a sibling selector: `input:user-invalid ~ .error { display: block; }`.
- Link message and input: `aria-describedby="email-error"`; set `aria-invalid` with JS when needed.
- Colour is not enough: add text, an icon or a border change. Aim for 3:1 contrast on the border and 4.5:1 on text.
- Native validation attributes (`required`, `type="email"`, `min`, `pattern`) already drive `:valid` and `:invalid`.

## What to say in the interview
"I keep the focus ring and style it with `:focus-visible` so only keyboard users see it. For errors I use `:user-invalid` so the field is not red before the user has typed anything, and I show a real text message linked with `aria-describedby`. I never use colour alone to show an error."

## Common mistakes
- `outline: none` with no replacement.
- Styling `:invalid` and getting a red form on load.
- Error message only inside a placeholder or only a red colour.
- Using `:focus` for the ring, so mouse users get a ring on every click.
- Referencing an error message from `aria-describedby` but never rendering it when it matters. Show the message (or set it with JS) at the moment the field becomes invalid.

## Common follow-up questions
- Difference between `:focus`, `:focus-visible`, `:focus-within`?
- How do you announce an error to a screen reader?
- Native validation vs a library like react-hook-form?
