# Accessible button, label and image alt

**Accessibility means that everyone, including keyboard and screen reader users, can perceive and operate the page.** Most of it comes from using the right native elements with proper names.

## Analogy
A building: a real `<button>` is a proper door with a handle and a sign. A `<div onclick>` is a painting of a door: it looks right, but you cannot walk through it.

## Key points
- **Button**: `<button>` gives focus, Enter and Space, `role=button` and disabled behaviour for free. Set `type="button"` unless it submits a form. Use `<a href>` for navigation.
- **Label**: `<label for="id">` + `id` on the input (or wrap the input). It gives the control its name and makes the label text clickable. A `placeholder` disappears and is not a label.
- **Help text**: link it with `aria-describedby="id"`; it is read after the name.
- **Alt text**:
  | Image | `alt` |
  |---|---|
  | informative (photo, chart) | describes the content or purpose |
  | decorative (divider, flourish) | `alt=""` so it is skipped |
  | inside a link or button | describes the action ("Go to home") |
  | missing attribute | screen reader may read the file name: always include it |
- **Icon only buttons** need an accessible name: `aria-label="Close"` or visually hidden text. Hide the icon itself with `aria-hidden="true"`.
- **Focus**: never `outline: none` without a replacement. Use `:focus-visible`.
- **First rule of ARIA**: do not use ARIA if a native element does the job. A wrong ARIA role is worse than none.
- Contrast: text 4.5:1, large text and UI borders 3:1. Touch targets about 44px.

## What to say in the interview
"I start with the right native element: a button for actions, a link for navigation, a label tied to each input, and meaningful alt text, or empty alt for decoration. That gives keyboard support and names for free. I only add ARIA, like `aria-label` on an icon button, where HTML cannot express it, and I check it by tabbing through the page."

## Common mistakes
- `<div>` or `<span>` with a click handler as a button.
- Placeholder used as the only label.
- `alt="image"`, or repeating the nearby caption word for word.
- `outline: none` without a replacement.
- `aria-label` that differs from the visible text (breaks voice control).
- Icon font or SVG announced as "graphic" without a name on the button.

## Common follow-up questions
- What is the accessible name of an element and how is it computed?
- `aria-label` vs `aria-labelledby` vs `aria-describedby`?
- How do you test accessibility (keyboard only, screen reader, Lighthouse, axe)?
