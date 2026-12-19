# Holy grail layout

**The holy grail layout is a header, footer and a three column middle band (sidebar, fluid main, sidebar).** In modern CSS it is a few lines of Grid with named areas, which used to need floats and negative margins.

## Analogy
A newspaper front page: a headline on top, a footer at the bottom, and in the middle two narrow side columns around the main story. `grid-template-areas` is the paper layout sketch you draw before placing the articles.

## Key points
- `display: grid` on `body` with `min-height: 100vh` gives the page full height.
- Rows `auto 1fr auto`: header and footer size to their content, the middle takes the rest (this also gives the **sticky footer** effect).
- Columns `200px 1fr 200px`: fixed sidebars, fluid centre.
- `grid-template-areas` is a visual map. Each region sets `grid-area: name`.
- The map can be redefined in a media query, so mobile reordering needs no HTML change.
- Put `main` first in the source: better for screen readers, SEO and keyboard users, because the primary content comes first.
- `1fr` has an automatic minimum of its content; use `minmax(0, 1fr)` if wide content (code blocks, tables) pushes the column out.

## What to say in the interview
"I use Grid with named areas: three rows `auto 1fr auto` and three columns `200px 1fr 200px`. The areas make the layout readable and let me restack it on mobile by changing one property. I keep `main` first in the DOM for accessibility and place it visually with the grid."

## Common mistakes
- Using `height: 100vh` instead of `min-height`, so long content overflows.
- Forgetting the `1fr` row, so the footer floats in the middle.
- A `grid-template-areas` map that is not rectangular (invalid, the whole declaration is ignored).
- Hiding or reordering content visually in a way that breaks the reading order.

## Common follow-up questions
- Flexbox solution?
- `order` property and accessibility?
- Grid vs Flexbox: which one for page layout, which for components?
