# Media query breakpoints

**Media queries apply CSS only when conditions such as viewport width or user preferences match.** Mobile first means the base CSS is the small layout and `min-width` queries add complexity for bigger screens.

## Analogy
Packing for a trip: you pack the essentials first (phone layout) and add more items (columns, sidebar) only when the suitcase (screen) is bigger.

## Key points
- Syntax: `@media (min-width: 640px) { ... }`. Combine with `and`, `,` (or) and `not`.
- **Mobile first** (`min-width`): base styles are the simplest; each query adds. Smaller CSS for phones, easier to reason about.
- **Desktop first** (`max-width`): base is the big layout; queries remove. Phones download and override more.
- Order matters: with equal specificity the later rule wins, so go small to large.
- Common breakpoints: about 640, 768, 1024, 1280 px. Better: add a breakpoint **where the content breaks**, not for a device.
- The viewport meta tag is required, otherwise mobile browsers lay out at 980px and scale down.
- Other media features:
  | Feature | Use |
  |---|---|
  | `prefers-color-scheme: dark` | dark mode |
  | `prefers-reduced-motion: reduce` | switch off animations |
  | `hover: hover`, `pointer: fine` | hover effects only where hover exists |
  | `print` | print styles |
  | `orientation: landscape` | orientation |
- Use `rem`/`em` in breakpoints (`40em`) so they respect the user's font size.
- Less media queries needed with `auto-fit/minmax`, `clamp()`, flex wrap, and container queries for component level responsiveness.

## What to say in the interview
"I write mobile first: base styles for a narrow screen, then `min-width` queries in ascending order that add columns and the sidebar. I pick breakpoints where the content starts to look bad, not by device names. I also use feature queries like `hover: hover` and `prefers-reduced-motion`, and I make sure the viewport meta tag is present."

## Common mistakes
- Missing viewport meta tag, so queries never match on phones.
- Mixing `min-width` and `max-width` and getting overlapping ranges.
- Breakpoints written in the wrong order, so a later rule overrides a bigger one.
- Hiding content with `display: none` on mobile that is needed (accessibility and wasted download).
- Hover effects on touch devices (sticky hover).

## Common follow-up questions
- When would you use a container query instead of a media query?
- How do `clamp()` and `vw` units reduce the number of breakpoints?
- How do you test responsive layouts?
