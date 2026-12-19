# URL as state with search params

**URL state means the address bar holds the state that describes "what the user is looking at": filters, sort, page, tab, selected id.** It makes views shareable, bookmarkable, refresh safe and wired to the Back button for free.

## Analogy
It is a **GPS coordinate**. `useState` is "I remember where I am", which is lost when you close the app. The URL is the coordinate written on a card: you can hand it to a friend, put it in your pocket, and anyone can arrive at the exact same place.

## Key points
- Put it in the URL when the state is **shareable or navigational**: search text, filters, sort, page, active tab, open item id.
- Keep it OUT of the URL when it is private, huge or short lived: form drafts, passwords, tokens, hover and modal animation state.
- `const [params, setParams] = useSearchParams()` (React Router) or `useSearchParams` / `router.replace` (Next.js).
- Values are always strings or `null`. **Parse and validate** every param. Users can type anything into the address bar.
- Use the **callback form** `setParams((prev) => ...)` to keep unrelated params.
- **Defaults**: remove params equal to the default so URLs stay clean, and a clean URL equals the default view.
- **Reset the page** when any filter changes. Page 7 of "all" does not exist in "games".
- `replace: true` for high frequency changes (typing), push for deliberate ones (new page), so Back behaves well.
- The URL is the single source of truth. Derive the UI from it, do not mirror it into `useState`, or the two will drift apart.
- Debounce the network call (or the URL write) for search, not the controlled input value.

## What to say in the interview
"For list screens I keep filters, sort and page in the query string, not in component state. The page then survives a refresh, can be shared, and the browser Back button just works. I wrap it in a hook that parses and validates the params, applies defaults, keeps other params when updating, and resets the page when a filter changes. Typing uses replace so I do not spam history. Anything private or transient stays in local state."

## Common mistakes
- Mirroring the URL into `useState` and trying to keep both in sync.
- Not validating: `?page=abc` gives `NaN` and the page crashes.
- Overwriting all params when changing one (`setParams({ category })`).
- Forgetting to reset the page when the filter changes.
- Pushing a history entry on every keystroke.
- Putting sensitive data (tokens) in the URL: it ends up in logs and history.

## Common follow-up questions
- How do you store arrays (`?tags=a&tags=b`) or objects in the URL?
- How would you do this with Next.js and server components?
- How do you keep scroll position or avoid flashes when only the query string changes?
- Where would you keep the filters if the user has several tabs of the same list?
