# CSS tooltip

**A CSS tooltip is a pseudo-element (`::after`) that reads its text from an attribute with `content: attr(...)` and is shown on `:hover` and `:focus-visible`.** It is positioned absolutely against its trigger, which therefore needs `position: relative`.

## Analogy
A speech bubble in a comic: the bubble is drawn next to the character and points at them. The bubble only appears when the character is "spoken to" (hover or focus).

## Key points
- `attr(data-tooltip)` pulls the text from the HTML, so one CSS rule serves every tooltip.
- `position: relative` on the trigger, `position: absolute` on the pseudo-element. `bottom: 100%` puts it right above; `left: 50%` plus `translateX(-50%)` centres it.
- The arrow is `::before`: a zero-size box whose borders are transparent except the one that faces the element (the CSS triangle trick).
- Hide with `opacity: 0; visibility: hidden; pointer-events: none`. `visibility` removes it from hit testing, `pointer-events: none` stops it eating hovers.
- Show on `:hover` **and** `:focus-visible` (or `:focus-within`), otherwise keyboard users never see it.
- Pseudo-element text is **not reliably read by screen readers**. Add `aria-label` or `aria-describedby` pointing at real text. Tooltips must never hold the only copy of important information.
- Touch devices have no hover. Use tooltips for extra help only. Wrap hover effects in `@media (hover: hover)` if they would stick on tap.
- It can get clipped by an ancestor with `overflow: hidden` and does not flip when near the viewport edge. Libraries (Floating UI), the Popover API or CSS anchor positioning solve that.

## What to say in the interview
"I use `position: relative` on the trigger and an absolutely positioned `::after` with `content: attr(data-tooltip)`. A `::before` makes the arrow. It shows on hover and focus-visible, fades with opacity and visibility, and has `pointer-events: none`. For accessibility I would also add an `aria-label` or `aria-describedby`, because pseudo-element text is not dependable for screen readers. For anything near edges or inside scrolling containers I would use the Popover API or Floating UI."

## Common mistakes
- Forgetting `position: relative` on the trigger (the bubble flies to the page corner).
- Only handling `:hover`, which excludes keyboard users.
- `display: none` to hide, which prevents the fade and can cause flicker.
- No `pointer-events: none`, causing the tooltip to flash when the mouse crosses it.
- Putting the tooltip on an element with `overflow: hidden`: it gets clipped.
- Using it for critical information.

## Common follow-up questions
- Why does the arrow use borders? (A box with 0 width and height shows its borders as four triangles; colour only one.)
- How would you delay the tooltip by 300ms so it does not flicker? (`transition-delay` on the show state.)
- How do you handle tooltips near the right edge of the screen? (Flip with JS or use anchor positioning with `position-try-fallbacks`.)
