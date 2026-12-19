# Sticky header

**`position: sticky` makes an element behave like `relative` until it reaches a scroll offset (for example `top: 0`), then it sticks like `fixed`.** Unlike `fixed`, it stays in the normal flow, so it still takes up its own space and does not need padding hacks.

## Analogy
A sticky note on a document that you drag along: it sits in its place on the page, but once you scroll past it, it stays glued to the top edge of your screen.

## Key points
- `position: sticky` + an offset (`top: 0`) is required. Without the offset it is just `relative`.
- The element sticks **inside its parent**. When the parent scrolls out of view, the sticky element leaves with it. Put the header directly in `body`, or in a tall wrapper.
- An ancestor with `overflow: hidden | auto | scroll` becomes the scroll container and breaks sticky on the page. This is the number one "why is my sticky not working" cause.
- Add `z-index` and a background, otherwise positioned or transformed content paints over the header.
- Anchor links scroll the target to the very top. `scroll-padding-top` on `html` (or `scroll-margin-top` on the target) reserves room for the header.
- `fixed` removes the element from the flow, so you must add `padding-top` to the body and keep the number in sync with the header height.

## What to say in the interview
"I use `position: sticky; top: 0` with a `z-index` and a background. It keeps the header in the flow so I do not need to offset the body. For anchor links I add `scroll-padding-top` on `html`. If sticky does not work I check ancestors for `overflow` and make sure the parent is taller than the header."

## Common mistakes
- Forgetting `top: 0` (the element will not stick).
- Putting the header inside a wrapper that is only as tall as the header itself.
- A parent with `overflow-x: hidden` (common when fixing horizontal scroll).
- No `z-index`, so cards or images slide over the header.
- Hard-coding the header height in many places; use a CSS variable.

## Common follow-up questions
- How do you hide the header on scroll down and show it on scroll up? (Small JS with a scroll listener or IntersectionObserver that toggles a class using `transform: translateY(-100%)`.)
- What is the difference between `overflow: hidden` and `overflow: clip` for sticky? (`clip` does not create a scroll container, so sticky keeps working.)
- When would you still pick `fixed`? (Overlays, floating buttons, modals.)
