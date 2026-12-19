# Responsive hamburger menu

**A hamburger menu collapses navigation links behind a toggle button on small screens, and shows them inline on larger screens.** Mobile first CSS with one `min-width` breakpoint does the switch, and a tiny bit of JS flips `aria-expanded`.

## Analogy
A restaurant with a counter and a drawer: on a wide table (desktop) all the cutlery is laid out. In a small lunchbox (mobile) the cutlery is in a drawer that you open when you need it.

## Key points
- **Mobile first**: write the base CSS for phones and layer `@media (min-width: 48rem)` on top. Less overriding, and phones download no desktop-only rules to ignore.
- The state lives in `aria-expanded` on the button. It is both the accessibility signal **and** the CSS hook: `.nav-toggle[aria-expanded="true"] + .menu`.
- The button is a real `<button type="button">` with an accessible name (`aria-label`) and `aria-controls` pointing to the menu id.
- Draw the icon with one `span` plus `::before` and `::after`. Open state: middle bar transparent, top and bottom rotated into an X (use `transform`, it is cheap).
- Desktop block: the button is `display: none` and the menu is forced to be visible with `display: flex`, regardless of the open state.
- Tap targets: at least 44 to 48 CSS pixels tall.
- Checkbox hack alternative needs no JS but is a weaker semantic (a checkbox, not a button) and does not expose `aria-expanded`.
- Breakpoint in `rem` (48rem = 768px by default) respects user font size settings.

## What to say in the interview
"I go mobile first. The menu is hidden by default, and a real button toggles `aria-expanded`, which my CSS reads to show the vertical list. At `min-width: 48rem` I hide the button and lay the links out in a row. The icon is pure CSS, animated with transforms, with focus styles and reduced motion handled. I would also close the menu on Escape and when a link is clicked."

## Common mistakes
- Desktop first with `max-width` queries piling up overrides.
- Using a `div` as the button: not focusable, no keyboard support.
- Forgetting to reset the open state on desktop (the menu stays hidden or the button is visible).
- Hiding the menu with `display: none` and then relying on JS to focus items inside it.
- No `aria-expanded` / `aria-controls`.
- Tap targets that are too small.
- Menu pushed outside the header by a missing `position: relative` when using an absolute dropdown.

## Common follow-up questions
- How do you animate the dropdown? (`display` cannot animate: use `grid-template-rows: 0fr` to `1fr`, or `max-height`, or `transform` with `visibility`.)
- Should the menu close when the user taps outside? (Yes: a click listener on the document, or a `<dialog>` / Popover API gives it for free.)
- How would you test it? (Resize in DevTools, tab through it, run it with a screen reader.)
