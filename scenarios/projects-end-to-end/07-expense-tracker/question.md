# Expense tracker with charts

Build an expense tracker end to end in **60 minutes**, including two charts drawn **by hand with SVG** (no chart library).

## Requirements
1. Add an expense: title, amount, category (Food, Transport, Rent, Fun, Health, Other) and date. Delete an expense.
2. A **month picker** (previous / next). The page shows that month's expenses, newest first, and the month **total**.
3. A **bar chart** of the total spent in each of the **last 6 months** (the selected month highlighted).
4. A **donut (or pie) chart** of the selected month **by category**, with a legend that repeats the numbers as text.
5. Money must be exact: store **integer cents**, show two decimals.
6. Validate on the server: positive amount, known category, real date (`2026-02-31` is invalid), non-empty title.
7. A real API with route handlers and data in a **local JSON file**. Loading, error and empty states.

## Examples
| Input | Result |
|---|---|
| `GET /api/expenses?month=2026-03` | `{ month, expenses, summary, months }` |
| `POST /api/expenses` with `amount: 19.99` | stored as `amountCents: 1999` |
| `POST /api/expenses` with `date: "2026-02-31"` | `400` |
| `GET /api/expenses?month=2026-13` | `400` |
| A month with no expenses | totals are 0, charts show an empty state, no `NaN` anywhere |

## How to practise
- Try it in your own editor first, using the plan in `projects/07-expense-tracker/README.md` as a time budget (read only the timeline, not the code).
- Then use **Install & Run** on the *Try it* tab to run the reference solution, and compare.
