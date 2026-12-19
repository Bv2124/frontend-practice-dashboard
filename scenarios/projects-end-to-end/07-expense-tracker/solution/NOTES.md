# Reference solution notes

The complete project is in `projects/07-expense-tracker/`.

## Walkthrough
1. `lib/expense-logic.js`: `toCents`, `isValidDate`, `shiftMonth`, `summarize` (by category and day) and `monthlyTotals` (last N months). All pure.
2. `lib/expense-store.js`: reads and writes `data/expenses.json`; demo data is built relative to today on the first run; a queue serialises writes.
3. `app/api/expenses/route.js`: `GET` returns `{ month, expenses, summary, months }`; `POST` validates and stores cents (201 / 400).
4. `app/api/expenses/[id]/route.js`: `DELETE` (204 / 404).
5. `components/charts.js`: `BarChart` (viewBox, scale, gridlines) and `DonutChart` (`stroke-dasharray` circles, legend).
6. `app/page.js`: month picker, form, list, charts; the fetch effect aborts stale requests.

## Things to say out loud
- Integer cents and why.
- How the SVG scale and the donut dash maths work.
- Why the legend and `aria-label` exist.
- What you would change for production: database, currencies, budgets, interactive charts or a library, tests.
