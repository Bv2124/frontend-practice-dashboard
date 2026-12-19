# Notes app with search and tags

**A notes app is CRUD plus a search and filter layer.** The interesting parts are the filter logic, form state, and not letting slow responses overwrite newer ones.

## Analogy
A library card catalogue: each note is a card, tags are the coloured stickers on the cards, and the search box is the librarian who flips through the drawers for you.

## Key points
- **API first.** `GET /api/notes?q=&tag=` does the filtering on the server and also returns the tag counts of **all** notes, so the chips stay visible while you search.
- **Pure filter function** (`filterNotes`): lower case both sides, check title, body and tags, and apply the tag filter with AND logic.
- **Normalise on save:** trim, lower case, remove duplicates with a `Set`.
- **Effect with cleanup:** the effect depends on `[query, tag]`, waits 300 ms (debounce), and its cleanup clears the timer and calls `controller.abort()`. Ignore the `AbortError`.
- **Controlled form:** one `draft` object in state, `editingId` null for "new" or the note id for "edit".
- **Two empty states:** no data at all vs no results for this filter. They need different messages.
- **Highlighting** matches means escaping the user's text before building a `RegExp` (otherwise `(` or `[` crashes it).

## What to say in the interview
"I start with the API and test it with curl, then the UI. Search is a pure function that lowercases both sides and matches title, body or tag, so it is easy to test. The list endpoint returns the filtered notes plus tag counts from the full set, so the chips never vanish. On the client, the fetch effect debounces by 300 ms and aborts the previous request in its cleanup, so an old slow response can not replace a newer one. Tags are normalised when saving. In production I would use a database with full text search, paginate, add autosave and auth."

## Common mistakes
- Forgetting `toLowerCase()`: "React" does not match "react".
- Building the tag chips from the filtered list, so they disappear as you type.
- Not escaping the query before `new RegExp(query)` when highlighting.
- A fetch effect without cleanup: race conditions and state updates after unmount.
- Mutating the `draft` or `notes` state directly instead of creating new objects and arrays.
- One generic "Nothing here" message for both empty cases.

## Common follow-up questions
- How would you scale search? (Database index or a search engine; debounce; pagination.)
- How would you add autosave? (Debounced PUT, a "Saved" indicator, handle failures.)
- How would you support multiple tag filters? (Array in state, `tags=a,b` in the URL, AND vs OR choice.)
- Where would you keep the filters? (In the URL query string so a search can be shared and survives refresh.)
