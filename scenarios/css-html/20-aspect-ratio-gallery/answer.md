# aspect-ratio gallery

**`aspect-ratio` keeps a box at a fixed width to height proportion.** You set one dimension (usually the width from the layout) and the browser calculates the other one.

## Analogy
A photo frame that is always 4:3: you can make it bigger or smaller, but it never becomes a tall strip.

## Key points
- `aspect-ratio: 16 / 9` (or `1`, `4 / 3`) on a block. It needs **one** dimension to be `auto` (normally the height) to take effect.
- Great with grid: the column width is decided by `repeat(auto-fill, minmax(160px, 1fr))` and the height follows.
- For images and video: `object-fit: cover` crops to fill the box, `contain` shows all of it with empty bars.
- For `img` with `width` and `height` attributes the browser already uses the intrinsic ratio, which stops layout shift (CLS).
- If content is bigger than the ratio allows, the box grows (`min-height: auto`). Use `overflow: hidden` or `min-height: 0` if you want a strict box.
- Replaces the padding-bottom hack: `padding-top: 56.25%` with an absolutely positioned child.
- `grid-column: span 2` lets a wide tile take two columns; with `grid-auto-flow: dense` the grid can fill holes.

## What to say in the interview
"I let the grid decide the width with `auto-fill` and `minmax`, give each tile an `aspect-ratio`, and use `object-fit: cover` on the image so it fills the box without distortion. It replaces the old padding-bottom hack and prevents layout shift because the browser reserves the space before the image loads."

## Common mistakes
- Setting both width and height as well as `aspect-ratio`, so the ratio is ignored.
- Forgetting `object-fit`, so the image is stretched.
- Using `height: 100%` on an image inside a parent that has no height.
- Using `aspect-ratio` on an element whose content overflows and expecting it to clip.

## Common follow-up questions
- `object-fit: cover` vs `contain` vs `fill`?
- How would you add lazy loading and avoid layout shift?
- How do you make one tile in a grid twice as big?
