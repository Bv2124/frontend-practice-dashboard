# Multi-select dropdown with chips

**A multi-select is a list of selected values plus an open/closed flag.** Everything else, chips and check marks, is derived from those two pieces of state.

## Analogy
Think of a **buffet tray with a pencil**. The tray (list) can be folded away, and the pencil ticks the dishes (selected). The little name cards you carry back to your table are the chips.

## Key points
- State: `selected` (array of values) and `open`. Chips, check marks and the placeholder are **derived**, not stored.
- Toggle immutably: `selected.includes(v) ? selected.filter(x => x !== v) : [...selected, v]`.
- **Outside click**: wrapper `ref` plus `document.addEventListener("mousedown", ...)` inside `useEffect`, removed in the cleanup. Use `mousedown` so it runs before blur and click handlers.
- The chip remove button calls `event.stopPropagation()` so the click does not also toggle the dropdown.
- Follow the ARIA **select-only combobox** pattern: the trigger has `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant`; the list is `role="listbox"` with `aria-multiselectable`; options are `role="option"` with `aria-selected`.
- Keep the highlighted option in an `activeIndex` state and move it with arrow keys, wrapping at the ends.
- For a reusable version make it controlled: `value` and `onChange` props instead of internal state.

## What to say in the interview
"I keep `selected` and `open` in state and derive everything else. Toggling creates a new array. Chips map over the selected values and their remove button stops propagation. An effect registers a document `mousedown` listener for outside clicks and cleans it up. For accessibility I used the combobox and listbox roles with `aria-activedescendant`, so arrow keys, Enter and Escape work without moving real focus."

## Common mistakes
- Mutating `selected` with `push` or `splice`.
- Forgetting to remove the document listener (leak, and handlers fire on an unmounted component).
- Chip remove click bubbling and toggling the menu.
- Using `index` as key for chips (use the value).
- Building it from `div`s with only `onClick`, so keyboard users cannot use it.

## Common follow-up questions
- How would you add search / type-ahead filtering?
- How do you virtualize 10,000 options?
- How do you make it work inside a form (hidden inputs, validation)?
- Why not use `<select multiple>`? (poor styling and UX, but great built-in accessibility, so state the trade-off)
