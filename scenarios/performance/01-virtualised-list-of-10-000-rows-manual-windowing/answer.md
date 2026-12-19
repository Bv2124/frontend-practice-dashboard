# Virtualised list of 10,000 rows (manual windowing)

**Virtualisation (windowing) renders only the rows the user can see**, plus a small buffer, and fakes the rest with an empty tall container. The DOM stays tiny no matter how long the list is.

## Analogy
A **train window**. The whole landscape is 400 km long, but you only ever see the 50 metres in the window. The train does not carry the whole landscape, it just draws the part that passes by.

## Key points
- Two boxes: an outer **viewport** (fixed height, `overflow: auto`) and an inner **spacer** whose height is `count * rowHeight`. The spacer gives you a real scrollbar.
- Read `scrollTop` from the `onScroll` event and keep it in state.
- With a fixed row height the maths is O(1):
  - `start = floor(scrollTop / rowHeight) - overscan`
  - `end = ceil((scrollTop + viewportHeight) / rowHeight) + overscan`
  - clamp both to `[0, count]`.
- Place each visible row with `position: absolute; top: index * rowHeight` (or `translateY`). Absolute positioning means rows keep their place when the slice changes.
- **Overscan** (a few extra rows on each side) hides the short delay between scrolling and React re-rendering.
- Use the item id as `key`, never the index inside the slice, so DOM nodes are reused correctly while you scroll.
- Cost: render work is O(visible rows), not O(total rows). Scrolling creates a re-render per scroll event, so keep the row component cheap (or `memo` it).

## What to say in the interview
"I keep `scrollTop` in state and compute the first and last visible index from the fixed row height. A tall spacer div gives me the real scrollbar, and I render only that slice, absolutely positioned at `index * rowHeight`, with an overscan of a few rows to avoid blank flashes. That turns 10,000 DOM nodes into about 25. For variable heights I would store measured heights and use a prefix-sum plus binary search, or use TanStack Virtual or react-window in production."

## Common mistakes
- Using the slice index as `key`, which remounts rows while scrolling.
- Forgetting the spacer height, so there is no scrollbar or the scrollbar jumps.
- No overscan, which shows white gaps on fast scroll.
- Not clamping `start` and `end`, which gives negative indexes at the top and `undefined` rows at the bottom.
- Heavy row components: virtualisation reduces the count, not the cost per row.
- Ignoring accessibility: Ctrl+F cannot find rows that are not in the DOM, and screen readers need `aria-rowcount` style hints.

## Common follow-up questions
- How do you handle rows with unknown or dynamic height?
- How would you scroll to a given index, and keep the scroll position when new items are prepended?
- What are the accessibility costs of virtualisation?
- Pagination or virtualisation: how do you choose?
