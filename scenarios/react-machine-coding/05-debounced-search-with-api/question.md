# Debounced search with API

`fakeApi.js` gives you `searchLanguages(query)`, a fake search endpoint (400 ms delay, works offline). Build a search box that calls it **only after the user stops typing**.

## The API
| Function | Resolves with |
|---|---|
| `searchLanguages(query)` | `string[]` of programming languages whose name contains the query |

`apiConfig.mode` is `"ok"`, `"empty"` or `"error"`. The app already has a **Simulate** dropdown for it.

## Requirements
1. A search input that always responds instantly to typing (it is a controlled input).
2. The API is called **400 ms after the last keystroke** (debounce delay = 400 ms). Typing `java` quickly must make **one** request, not four.
3. An empty or spaces only query does not call the API and shows the hint `Type to search languages`.
4. While waiting show `Searching...`. On success show the list. If the list is empty show `No results for "<query>"`. On failure show the error message.
5. A slower, older response must never replace a newer one (use cleanup).
6. Show a counter `API requests: N` so you can **see** the debounce working. Typing `java` fast should add exactly 1.

## Acceptance checklist
- [ ] Type `java` quickly: counter goes up by 1, results are Java and JavaScript
- [ ] Typing letters shows them immediately in the input (no lag)
- [ ] Clearing the input resets to the hint and makes no request
- [ ] Type `zzz`: shows `No results for "zzz"`
- [ ] Simulate **Error** and type something: the error message appears
- [ ] Type `r`, then quickly `ru`: only the `ru` results are ever shown
