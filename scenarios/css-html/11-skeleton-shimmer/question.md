# Skeleton shimmer

Build the **loading placeholder** for a list of profile cards. Instead of a spinner, show grey shapes in the layout of the real content, with a light shimmer sweeping across them.

The HTML has two parts: a **skeleton card** (what you style) and a **real card** below it (already styled) so you can compare the sizes.

## Requirements

| # | Requirement |
|---|---|
| 1 | A reusable `.skeleton` class gives any element the grey placeholder look (rounded, no text colour). |
| 2 | The skeleton card matches the real card: a 48px round avatar, a title line (60% wide), a subtitle line (40%) and a two-line text paragraph. |
| 3 | A light highlight (shimmer) travels left to right across **every** skeleton block in sync, repeating forever. |
| 4 | The skeleton and the real card have **exactly the same outer height** (no layout shift on swap). |
| 5 | Colours are CSS variables so the shimmer can be restyled in one place (`--sk-base`, `--sk-highlight`). |
| 6 | With `prefers-reduced-motion`, the shimmer stops and the blocks stay flat grey. |
| 7 | The placeholder region carries `aria-busy="true"` and the blocks are hidden from screen readers (done in the HTML). |

Edit `styles.css`. The HTML is already done.
