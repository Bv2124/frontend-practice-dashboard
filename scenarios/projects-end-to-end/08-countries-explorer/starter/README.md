# Your workspace

Build the app in your own folder or editor. Suggested order:

1. A local dataset (JSON file) and a pure `queryCountries` function: filter, sort a copy, clamp the page, slice
2. `GET /api/countries` with `q`, `region`, `sort`, `page`, `pageSize` and validation (400 for bad region or sort)
3. Page: fetch on state change, table, loading / error / empty states
4. A `useDebounce` hook wired to the search box
5. `AbortController` in the fetch effect, reset to page 1 on filter change, the pager and "Showing 11 to 20 of 70"

Time budget: 60 minutes. See `projects/08-countries-explorer/README.md` for the plan.
