# box-sizing

**`box-sizing` decides what `width` and `height` measure.** With `content-box` (the default) they measure only the content and padding and border are added outside; with `border-box` they include padding and border.

## Analogy
A parcel: **content-box** = you give the size of the item and the courier adds the bubble wrap (padding) and the carton (border) on top. **border-box** = you give the size of the whole parcel and the item is squeezed to fit.

## Key points
- `content-box`: total width = `width` + padding + border.
- `border-box`: total width = `width`. The content area becomes `width - padding - border`.
- `margin` is never part of the box in either mode.
- The standard reset:
  ```css
  *, *::before, *::after { box-sizing: border-box; }
  ```
- `border-box` makes percentage columns predictable: `33.33%` + padding still equals `33.33%`.
- `width: 100%` + padding with `content-box` overflows the parent. With `border-box` it fits.
- Some form controls (`select`, `button`, `input[type=checkbox]`) already default to `border-box` in browsers.
- Using `inherit` (`html { box-sizing: border-box } *, *::before, *::after { box-sizing: inherit }`) lets a third party widget opt out locally.

## What to say in the interview
"I set `box-sizing: border-box` on everything in my global reset. It makes width mean the visible box, so padding and borders do not change the layout maths. Without it, a column of 50% with padding is wider than 50% and the row wraps."

## Common mistakes
- Setting the reset only on `*` and forgetting `::before` and `::after`.
- Expecting `margin` to be included in `width`.
- Mixing both models in one layout and getting off by a few pixels.
- Adding the `border-box` rule after more specific rules that set `box-sizing: content-box` (specificity).

## Common follow-up questions
- Why do most resets use `border-box`?
- What is the content box, padding box, border box and margin box?
- How does `box-sizing` interact with `min-width` and `max-width`?
