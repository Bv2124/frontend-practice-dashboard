# Responsive card grid with auto-fit minmax

**`grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))` makes the browser pick the number of columns for you.** Each column is at least 220px, and leftover space is shared, so the grid is responsive with zero media queries.

## Analogy
Tables in a restaurant hall: each table needs at least 220px of space. The staff (the browser) puts as many tables in a row as fit, then stretches them evenly to use the whole row.

## Key points
- `repeat(auto-fit, ...)` repeats the column definition as many times as fit in the container.
- `minmax(220px, 1fr)` = minimum 220px, maximum an equal share of the free space (`1fr`).
- **auto-fit** collapses empty tracks so existing items stretch; **auto-fill** keeps the empty tracks, so items stay at their size when there are few of them.
- `gap` is the modern way to space grid items (no margin hacks).
- On screens narrower than 220px a plain `minmax(220px, 1fr)` overflows. `minmax(min(100%, 220px), 1fr)` fixes it.
- Use `max-width` plus `margin: 0 auto` for a centred container.

## What to say in the interview
"I use `repeat(auto-fit, minmax(220px, 1fr))` because it is intrinsically responsive: the layout reacts to the container width, not the viewport. I reach for media queries only when the layout itself must change, for example moving a sidebar below the content."

## Common mistakes
- Mixing up `auto-fit` and `auto-fill`.
- Using `px` for both min and max, so nothing stretches.
- Using `100%` instead of `min(100%, 220px)` and getting overflow on tiny screens.
- Giving the cards a fixed width, which fights the grid track.

## Common follow-up questions
- auto-fit vs auto-fill, what differs with only 2 cards?
- Container queries vs media queries for components?
- How do you set a different span for one card?
