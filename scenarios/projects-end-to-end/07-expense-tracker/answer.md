# Expense tracker with charts

**An expense tracker is CRUD with exact money maths and a small data-visualisation layer.** Interviewers use it to check number handling, derived data and whether you can draw charts without a library.

## Analogy
A shoebox of receipts. Each receipt is a record. The monthly total is you adding them up, the bar chart is stacking the monthly totals side by side, and the donut is cutting a pie in slices by receipt type.

## Key points
- **Money as integer cents.** `19.99 * 100` is `1998.9999999999998` in JavaScript, so use `Math.round`. Convert to dollars only for display (`toFixed(2)`).
- **Dates as `YYYY-MM-DD` strings** and months as `YYYY-MM`. `startsWith("2026-03")` filters a month. Validate real dates with a round trip through `Date.UTC`.
- **Pure helpers** (`summarize`, `monthlyTotals`, `shiftMonth`) shared by API and UI: easy to test.
- **Bar chart:** `viewBox` for responsiveness, `scale = value / max * plotHeight`, bar `y = baseline - barHeight` because SVG y grows down, a "nice" rounded max for the gridlines.
- **Donut chart:** circle radius `15.9155` gives circumference 100. Each slice is one circle with `stroke-dasharray="percent rest"` and a `stroke-dashoffset` that moves its start.
- **Accessibility:** `role="img"` with an `aria-label`, `<title>` elements for tooltips, and a text legend because colour alone is not enough.
- **Empty data:** guard division by zero (`max` of an empty month, total 0).

## What to say in the interview
"I store money as integer cents to avoid floating point errors and convert only at the edges. The server validates amount, category and a real calendar date, and returns the month's expenses together with the summary and the last six monthly totals, so the page makes one request per month. The charts are plain SVG: a viewBox so they scale, a scale function for the bars, and stroke-dasharray circles for the donut. Each chart has an aria-label and a text legend. In production I would use a database, handle currencies, add budgets and tests, and move to a chart library once I need animation and interaction."

## Common mistakes
- Adding floats directly (`0.1 + 0.2`) and showing `0.30000000000000004`.
- Using `toISOString().slice(0, 10)` for "today": it is the UTC date and can be a day off.
- Forgetting that SVG y grows downward, so bars hang from the top.
- Dividing by zero when a month has no spending (`NaN` attributes, broken chart).
- Colour-only legends, no text alternative.
- Doing the totals in the UI in several places instead of one shared function.

## Common follow-up questions
- How would you add tooltips and click-to-filter to the charts? (Hover state per mark, an `onClick` that sets the category filter.)
- When is a chart library worth it? (Many chart types, zoom, animation, large data, time axes.)
- How would you handle time zones? (Keep dates as plain calendar dates, not timestamps.)
- How would you test the summary logic? (Unit tests with fixed expenses, including month boundaries and empty months.)
