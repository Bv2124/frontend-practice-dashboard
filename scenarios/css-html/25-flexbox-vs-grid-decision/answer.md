# Flexbox vs Grid decision

**Flexbox is a one dimensional layout (a row or a column) driven by content; Grid is a two dimensional layout (rows and columns together) driven by the container.** They are not rivals: the usual answer is Grid for the page structure and Flexbox for the components inside it.

## Analogy
**Flexbox** = people queueing along a line: each person takes the space they need and you decide how to spread the free room. **Grid** = a seating plan with numbered rows and columns: the tables are placed on the plan, and one party can take several seats.

## Key points
| | Flexbox | Grid |
|---|---|---|
| Dimensions | 1 (main axis + cross axis per line) | 2 (rows and columns at once) |
| Sizing driven by | content (items grow and shrink) | container tracks (`fr`, `minmax`, `auto`) |
| Alignment across lines | each line is independent | items align to shared tracks |
| Overlap | awkward | easy (`grid-area`, same cell) |
| Gaps | `gap` | `gap` |
| Best at | navbars, toolbars, button rows, centring, distributing space | page layout, card grids, dashboards, forms with aligned labels |

Answers to the five pieces:
| # | Tool | Why |
|---|---|---|
| 1 | Flexbox | one row; `margin-left: auto` on the button pushes it right |
| 2 | Grid | two dimensions; `grid-template-areas` names header, sidebar, main, footer |
| 3 | Grid | `repeat(auto-fit, minmax(220px, 1fr))` gives equal columns and wraps without media queries |
| 4 | Flexbox (or `inline-flex`) | one row of two items, `align-items: center; gap: 8px` |
| 5 | Grid | `grid-column: span 2` and `grid-row: span 2` |

```css
/* 1. navbar */
.nav { display: flex; align-items: center; gap: 16px; }
.nav .login { margin-left: auto; }

/* 2. page */
.page {
  display: grid;
  grid-template-columns: 220px 1fr;
  grid-template-areas: "head head" "side main" "foot foot";
}

/* 3. cards */
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
```

Decision rule I use:
- Do I care about **both** directions at once? Grid.
- Is it one line of things where content decides the size? Flexbox.
- Do items in different rows need to line up in columns? Grid.
- Do I want items to wrap but keep their natural width? Flexbox with `flex-wrap`.

Combine both: a grid page, a flex navbar in the header, a grid of cards, and flex inside each card to push the footer button to the bottom (`margin-top: auto`).

## What to say in the interview
"I ask whether the layout is one dimensional or two. A row of things where the content decides the sizes is flexbox. If rows and columns must line up, or items span tracks, it is grid. In practice I use grid for page and card structure and flexbox inside components, and they nest freely."

## Common mistakes
- Using flexbox with percentage widths and `calc` to fake a grid.
- Using grid for a simple one row toolbar (more code for no gain).
- A flex row wrap that leaves a short last row because items keep their size. Grid keeps columns aligned.
- Forgetting `min-width: 0` on flex or grid items, which makes long content overflow.
- Using `float` or `inline-block` hacks in new code.
- Reaching for media queries where `auto-fit` + `minmax` would do.

## Common follow-up questions
- What does `subgrid` solve?
- Difference between `auto-fit` and `auto-fill`?
- How do you centre one item with each?
- Browser support today: is there any reason to avoid grid?
