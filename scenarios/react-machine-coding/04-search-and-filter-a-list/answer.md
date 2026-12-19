# Search and filter a list

**Filtering is derived data: the visible list is a pure function of the full list and the filter values.** You store the filters, you compute the result.

## Analogy
A library catalogue screen. The books on the shelves (the full data) never change when you type in the search box. The screen just shows a different *view* of the same shelves.

## Key points
- State holds only the **inputs**: `query`, `category`, `inStockOnly`. All three controlled.
- The filtered array is calculated in render. No `useEffect` plus `setFiltered`: that causes an extra render and a window where the list is out of date.
- One `filter` callback checks all conditions (AND). Normalise the query once: `trim().toLowerCase()`.
- `useMemo` is optional here (10 items). Mention it for big lists, but measure first.
- Count and empty state come from `visible.length`.
- Accessibility: every control has a label (`<label>` or `aria-label`), the result count can be an `aria-live="polite"` region so screen readers hear it change.

## What to say in the interview
"I keep only the three filter inputs in state and derive the visible list during render with a single filter that ANDs the conditions. That way there is no synchronisation bug between the filters and the list. For a very large list I would debounce the query and memoise the result, but only after measuring."

## Common mistakes
- `useEffect(() => setFiltered(...), [query])`: redundant state and an extra render.
- Mutating or sorting the original array in place (`PRODUCTS.sort(...)`). Copy first.
- Comparing without lowercasing, so `Desk` does not match `desk`.
- Forgetting the empty state, or showing `1 results`.
- Resetting only the query in "Clear filters".

## Common follow-up questions
- How would you sync filters with the URL?
- How do you debounce the search?
- When is `useMemo` worth it?
- How would you test the combination of filters?
