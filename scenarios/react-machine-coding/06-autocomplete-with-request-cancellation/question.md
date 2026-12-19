# Autocomplete with request cancellation

Build a city autocomplete using the fake API in `fakeApi.js`. The API is **deliberately racy**: the shorter the query the slower the answer, so the response for `r` arrives after the response for `rea`. Your component must never show stale suggestions.

## The API
| Function | Resolves with |
|---|---|
| `searchCities(query, { signal })` | up to 8 city names starting with `query` |

It honours the `AbortSignal` (rejects with an `AbortError`). Logs appear in the console panel. `apiConfig.mode` is `"ok"`, `"empty"` or `"error"` (use the **Simulate** dropdown).

## Requirements
1. A text input. While the user types, show a dropdown with the suggestions for the current text.
2. Every new keystroke **cancels the previous request** with an `AbortController`. Cancelled requests must not show an error or touch the UI.
3. States inside the dropdown: `Loading...`, `No matches`, or the error message.
4. Click a suggestion: its text goes into the input and the dropdown closes (and no new search starts).
5. Keyboard: **ArrowDown / ArrowUp** move the highlight (wrapping), **Enter** selects the highlighted suggestion, **Escape** closes the dropdown.
6. Accessible: the input has `role="combobox"`, `aria-expanded`, `aria-controls` and `aria-activedescendant`; the list has `role="listbox"` and options `role="option"` with `aria-selected`.
7. Empty input shows no dropdown and makes no request. Clean up on unmount.

## Acceptance checklist
- [ ] Type `rea` quickly: the console shows the requests for `r` and `re` as CANCELLED and only `rea` finishes
- [ ] The list only ever shows results for the latest text (`Reading`, never a flash of `r...` cities)
- [ ] `Loading...` appears while waiting
- [ ] ArrowDown, ArrowUp and Enter select a city; Escape closes the list
- [ ] Clicking a city fills the input and closes the list without a new request
- [ ] Type `qqq`: `No matches`. Simulate **Error**: an error message (not for cancelled requests)
