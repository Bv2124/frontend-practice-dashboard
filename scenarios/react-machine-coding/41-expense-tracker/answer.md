# Expense tracker

**Keep one array of expenses as the single source of truth and derive everything else (visible list, total, breakdown) while rendering.** A reducer handles add and delete, and one effect saves to `localStorage`.

## Analogy
A paper receipts shoebox. The shoebox (the array) is the only real record. The monthly total and the pie chart are not stored anywhere: you recalculate them from the receipts whenever you want to look.

## Key points
- **State**: `expenses` (reducer), `filter` (string), and the form fields with `errors`. Totals and the visible list are computed in the render body. Storing them would create two sources of truth that drift apart.
- **Reducer** `add` and `delete` returns new arrays (`[expense, ...state]`, `state.filter(...)`). Immutable updates make React notice the change.
- **Money as integer cents**: `Math.round(parseFloat(text) * 100)`. Floats give `0.1 + 0.2 = 0.30000000000000004`. Only format at display time with `Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })` (divide by 100 there).
- **Validation**: trim the title, parse the amount, collect errors in an object, and stop if there is any. Show messages with `role="alert"` and tie them to the inputs.
- **Sorting**: sort a copy (`[...list].sort(...)`) by date descending. ISO dates (`YYYY-MM-DD`) compare correctly as strings. Ties keep insertion order (new items are put first, and sort is stable).
- **Persistence**: lazy initial state reads storage once; an effect writes on change. Guard with `try/catch` and `Array.isArray`, and validate each item shape.
- **Breakdown**: one `reduce` into `{ category: cents }`. The bar width is `share = categoryTotal / grandTotal`. Guard `grandTotal === 0`.
- **Keys**: use the expense `id`, never the array index (rows get deleted and reordered).
- **A11y**: every input has a label, errors are announced, buttons say what they delete (`aria-label="Delete Coffee"`).
- **Performance**: not an issue here. If the list was huge: memoise the derived values with `useMemo`, then virtualise.

## What to say in the interview
"I keep the expenses array as the only state, managed by a small reducer with add and delete actions, and persisted to localStorage through lazy initial state plus an effect. The filter is separate state. The visible list, the total and the category breakdown are derived during render, so they can never get out of sync. Amounts are stored in integer cents to avoid floating point errors and formatted with Intl.NumberFormat. The form is controlled, validates on submit with messages under each field, and rows use stable ids as keys."

## Common mistakes
- Storing the total or the filtered list in state and forgetting to update it.
- Using floats for money.
- `expenses.push(...)` followed by `setExpenses(expenses)`.
- Parsing JSON from localStorage without `try/catch`, or trusting its shape.
- Index as key, so Delete removes the wrong row's state.
- Sorting the state array in place (`expenses.sort(...)`) which mutates it.
- Dividing by a zero total in the bar width (`NaN%`).
- Comparing `Number("")` (which is `0`) without noticing: an empty amount becomes `0`, so check the string.

## Common follow-up questions
- Editing an expense, and undo for delete?
- Monthly filter and totals per month?
- Moving to a server (optimistic add, rollback on error)?
- Currencies and locales?
