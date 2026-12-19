# Reference solution notes

The complete project is in `projects/08-countries-explorer/`.

## Walkthrough
1. `lib/countries.json`: the local dataset (70 countries, approximate figures, practice only).
2. `lib/country-logic.js`: `queryCountries` filters, sorts a copy, clamps page and page size, and slices.
3. `app/api/countries/route.js`: reads the query string, validates region and sort (400), adds a short fake delay, returns `{ items, total, page, pageSize, totalPages }`.
4. `hooks/useDebounce.js`: timer in an effect, cleared by the cleanup.
5. `app/page.js`: debounced search, region and sort selects, fetch effect with `AbortController`, page reset on filter change, the pager.

## Things to say out loud
- Why debounce and why the cleanup is the debounce.
- Why the fetch effect aborts the previous request.
- The page maths and why the page is clamped.
- What you would change for production: filters in the URL, React Query caching, cursor pagination, tests.
