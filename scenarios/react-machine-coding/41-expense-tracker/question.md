# Expense tracker

Build a small expense tracker: add expenses, see them in a list, filter by category, and see totals. This tests forms, derived state, a reducer, formatting, and persistence in one app.

## Requirements

1. **Add form** with four fields: **Title** (text), **Amount** (number), **Category** (select: Food, Transport, Bills, Fun, Other) and **Date** (date input, defaults to today).
2. **Validation** on submit, with an error message under the field:
   - Title must not be blank (`Title is required`).
   - Amount must be a number greater than 0 (`Enter an amount greater than 0`).
   Nothing is added while there are errors. After a successful add the form resets (date stays today, category stays the last used one).
3. **List** of expenses, newest date first (same date: the one added later first). Each row shows the title, category, date, formatted amount (for example `$12.50`) and a **Delete** button.
4. **Filter** by category with a select: `All` plus every category.
5. **Total** of the currently visible (filtered) expenses, formatted as money.
6. **Breakdown by category**: for each category that has expenses show its total and a horizontal bar whose width is its share of the total of ALL expenses.
7. **Empty state**: when nothing matches show `No expenses yet.`
8. **Persistence**: expenses are saved in `localStorage` under `"expenses-v1"` and loaded on start. Missing or corrupt data must not crash the app. On the very first visit (nothing stored) start with a few sample expenses.
9. Store amounts as **integer cents**. Never keep derived data (visible list, totals) in state.

## Expected behaviour

| Do this | See this |
|---|---|
| Add `Coffee`, `3.50`, Food | new row `$3.50` appears at the top (today), total goes up by `$3.50` |
| Submit with an empty title | `Title is required`, no new row |
| Submit with amount `0` or `-4` | `Enter an amount greater than 0` |
| Choose `Bills` in the filter | only Bills rows, total is the Bills total |
| Click Delete on a row | row disappears, total and bars update |
| Reload the page | the same expenses are still there |

## Acceptance checklist
- [ ] Controlled form with validation messages
- [ ] `useReducer` (or equivalent) with add and delete, no state mutation
- [ ] Newest first ordering, category filter, total, per category breakdown
- [ ] Money as integer cents, formatted with `Intl.NumberFormat`
- [ ] Persistence with safe loading (lazy initial state, try/catch, shape check)
- [ ] Empty state and accessible labels for inputs and buttons
