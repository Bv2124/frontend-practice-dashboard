# Expense Tracker with Charts (Next.js + route handlers + JSON file)

A complete reference solution. Add and delete expenses, browse month by month, and see a bar chart (last 6 months)
and a donut chart (by category). **Both charts are hand-rolled SVG**, no chart library. Data is stored in
`data/expenses.json` (created on first change; the first read shows demo data built around today's date).

```bash
npm install
npm run dev      # http://localhost:3000 (or the PORT you set)
```

## API
| Method and path | Body | Answer |
|---|---|---|
| `GET /api/expenses?month=2026-03` | - | `200 { month, expenses, summary, months }`, `400` bad month |
| `POST /api/expenses` | `{ title, amount, category, date }` | `201` expense (stored as `amountCents`), `400` bad input |
| `DELETE /api/expenses/:id` | - | `204`, `404` |

## 60-minute interview plan
| Minutes | What to build | What to say out loud |
|---|---|---|
| 0 to 5 | Clarify: fields, categories, one currency, month view? What charts? Create the app. | "Money is stored as integer cents to avoid float errors. Dates are `YYYY-MM-DD` strings." |
| 5 to 15 | `lib/expense-logic.js` (`toCents`, `summarize`, `monthlyTotals`), `lib/expense-store.js`, `GET` / `POST /api/expenses`. Test with curl. | "The maths is in pure functions: easy to test, shared by server and UI." |
| 15 to 30 | `app/page.js`: month picker, form with validation, list, loading / error / empty states. | "Validate in the browser for feedback and again on the server for safety." |
| 30 to 42 | `components/charts.js` `BarChart`: viewBox, scale function, `<rect>` per value, gridlines. | "SVG y grows downward, so a bar's y is `height - barHeight`. The viewBox makes it responsive." |
| 42 to 52 | `DonutChart` with `stroke-dasharray` circles, legend, `<title>` and `aria-label`. | "A circle with circumference 100 makes percentages trivial. The legend repeats numbers as text for accessibility." |
| 52 to 60 | Trade-offs and next steps. | "Production: a database, auth, currencies, budgets, CSV export, tests, and a chart library once charts get interactive." |

## Files
- `lib/expense-logic.js` pure money, date and summary helpers
- `lib/expense-store.js` JSON file storage with a write queue and demo data
- `app/api/expenses/route.js` list (with summary) and create
- `app/api/expenses/[id]/route.js` delete
- `components/charts.js` `BarChart` and `DonutChart` in plain SVG
- `app/page.js` the UI (client component)
