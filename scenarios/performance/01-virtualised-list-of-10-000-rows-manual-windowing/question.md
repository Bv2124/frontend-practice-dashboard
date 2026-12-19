# Virtualised list of 10,000 rows (manual windowing)

Rendering 10,000 DOM rows makes the page slow to load, slow to scroll and heavy on memory. Build a list that **looks** like it has 10,000 rows but only keeps a few dozen in the DOM.

Do it by hand (no `react-window`, no library). This is a classic "how does virtualisation really work" question.

## Requirements
1. Data: 10,000 items (`Row #1` ... `Row #10000`). Fixed row height of `40px`. Viewport (the scrolling box) is `400px` tall.
2. The scrolling box must have a normal scrollbar whose size matches 10,000 rows (`10,000 x 40 = 400,000px`).
3. Render only the rows that are visible plus an **overscan** of 5 rows above and below.
4. Each rendered row is placed at the right position, so row `n` always appears at `n * 40px`.
5. Show a live line: `Rendering X of 10,000 rows` so the learner can see the DOM stays small.
6. The `key` of each row is its stable id (not the position in the visible slice).

## Expected behaviour
| Scroll position (`scrollTop`) | Visible rows | Rendered rows (overscan 5) |
|---|---|---|
| `0` | 1 to 10 | 1 to 15 |
| `400` | 11 to 20 | 6 to 25 |
| `399,600` (bottom) | 9,991 to 10,000 | 9,986 to 10,000 |

* Fast scrolling must not show blank gaps.
* Scrolling must stay smooth: the number of DOM nodes does not grow while you scroll.

## Bonus
* A "Jump to row 5,000" button that scrolls the box programmatically.
