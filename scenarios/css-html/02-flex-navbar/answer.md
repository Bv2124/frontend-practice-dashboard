# Flex navbar

**A flex navbar is a row-direction flex container whose children (logo, link list, action button) line up on one axis.** Flexbox handles alignment and the leftover space, so no floats or fixed widths are needed.

## Analogy
Seats on a bench: the bench (`display: flex`) puts everybody in one row, and `margin-left: auto` is a friend who says "I will sit at the far end, everybody else stays together".

## Key points
- `display: flex` on the parent turns direct children into flex items in a row (default `flex-direction: row`).
- `align-items: center` centres items on the **cross axis** (vertically in a row).
- `margin-left: auto` on one item eats all the free space and pushes it (and anything after it) to the right.
- Nested flex: the `ul` is a separate flex container for the links; `gap` replaces old margin hacks.
- `ul` has default `padding-left` and `margin`; reset them when you use it for navigation.
- Use `nav > ul > li > a` for correct semantics, and `aria-current="page"` for the active link.
- `gap` is cleaner than margins because there is no extra space after the last item.

## What to say in the interview
"I make the header a flex container with `align-items: center`, nest a second flex container for the links, and use `margin-left: auto` on the call to action to push it right. I prefer that to `justify-content: space-between` when there are more than three groups, because I control exactly which item moves."

## Common mistakes
- Putting `display: flex` on `nav` but expecting the `li` items to be in a row (they are grandchildren, not children).
- Forgetting to reset `ul` padding, so the links are indented.
- Using `float` or fixed margins instead of `gap`.
- Hiding the active state with colour only (not accessible).

## Common follow-up questions
- How would you make it a hamburger menu on mobile?
- `justify-content: space-between` or `margin-left: auto`?
- How do you keep the navbar on top while scrolling?
