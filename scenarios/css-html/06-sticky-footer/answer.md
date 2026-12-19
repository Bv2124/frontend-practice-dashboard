# Sticky footer

**A sticky footer stays at the bottom of the viewport when the page is short, but is pushed down (not overlapping) when the content grows.** It is a layout problem, solved by making the page a column that is at least one screen tall and letting the main area grow.

## Analogy
A bookshelf with a fixed-height bottom shelf: the books (content) take what they need, the empty space goes between the books and the bottom shelf, never below it.

## Key points
- Give the page `min-height: 100vh` (or `100dvh`). It is a **minimum**, so longer content can still grow the page.
- **Flexbox**: `body { display: flex; flex-direction: column; }` and `main { flex: 1; }` (shorthand for `flex-grow: 1`).
- **Grid**: `body { display: grid; grid-template-rows: auto 1fr auto; }`. The middle `1fr` row eats the spare space. Works great for header / main / footer.
- `100vh` on mobile browsers can be taller than the visible area (address bar). `100dvh` follows the real visible height; use `100vh` as a fallback.
- `position: fixed; bottom: 0` is a **different** thing: it floats over content and needs bottom padding on the page.
- `position: sticky; bottom: 0` keeps a bar at the bottom of the scrolling area, still in flow.

## What to say in the interview
"I make the body a grid with `grid-template-rows: auto 1fr auto` and `min-height: 100dvh`. Header and footer size to their content and the main row stretches. I use `min-height`, not `height`, so long pages still grow instead of overflowing."

## Common mistakes
- `height: 100vh` on the body: content overflows the box on long pages.
- Forgetting the `html`/`body` margin reset, which causes a small scrollbar (8px body margin + 100vh).
- Using `position: absolute; bottom: 0` on the footer, which overlaps the content on long pages.
- Relying on a hard-coded `margin-top` to push the footer down.
- Not setting `flex: 1` on `main` (the footer then sits right under the content).

## Common follow-up questions
- Flex or grid, which one would you choose? (Grid for a page frame, flex when you are already in a column flow.)
- What changes when there is a sticky header too? (Nothing: the middle row still stretches.)
- How would you do it in older browsers? (The old `min-height: calc(100vh - footerHeight)` trick, which needs a known footer height.)
