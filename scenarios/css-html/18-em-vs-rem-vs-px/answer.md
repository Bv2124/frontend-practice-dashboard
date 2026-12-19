# em vs rem vs px

**`px` is an absolute length, `rem` is relative to the root font size and `em` is relative to the current element's font size.** Relative units scale with the user's settings, which is why they are preferred for text and spacing.

## Analogy
**px** = a ruler, always 1 cm. **rem** = "one house unit" defined once for the whole building. **em** = "as tall as the person standing next to you": nest people and the sizes compound.

## Key points
| Unit | Relative to | Compounds when nested? | Good for |
|---|---|---|---|
| `px` | the CSS pixel | no | borders, hairlines, shadows, tiny fixed details |
| `rem` | `font-size` of `html` | no | font sizes, global spacing, media queries |
| `em` | own `font-size` (for `font-size`: the parent's) | **yes** | padding/margin inside a component that should scale with its text |
| `%` | depends on the property | for `font-size` yes | widths |

- Default root size is `16px`, so `1rem = 16px`, but a user may have changed it to 20px or 24px. `rem` follows them, `px` does not.
- `em` in `font-size` multiplies by the parent: 1.25em inside 1.25em inside 1.25em = 1.95 times.
- `em` in `padding`, `margin`, `width` uses the element's **own** computed font-size.
- Browser zoom scales `px` too, but the "text only" font size setting only scales relative units.
- Do not set `html { font-size: 10px }`. Leave `100%`, or use `62.5%` knowingly as a trade off.
- Media queries use `em`/`rem` of the **initial** font-size (browser default), not your `html` rule.

## What to say in the interview
"I use `rem` for font sizes and global spacing so they respect the user's browser setting, `em` for component internal padding that should scale with the component's own text, and `px` for borders and shadows. I avoid `em` for font-size in nested structures because it compounds."

## Common mistakes
- Using `em` for font sizes on nested elements and getting giant text.
- Setting `html { font-size: 62.5% }` and then forgetting to set body text back to `1.6rem`.
- Fixing the root in `px`, which overrides the user's preference.
- Using `px` everywhere and breaking text-only zoom.

## Common follow-up questions
- What is `1em` when used for `padding` vs for `font-size`?
- What are `ch`, `vw`, `vh` and `dvh` for?
- Why do media queries ignore the `html` font-size?
