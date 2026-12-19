# Countries Explorer with Debounced Search and Pagination (Next.js + route handlers)

A complete reference solution. Search 70 countries by name, capital or code, filter by region, sort, and page through
the results. The dataset is a local file (`lib/countries.json`, approximate figures, for practice only): **no external API, no database,
nothing is written to disk.**

```bash
npm install
npm run dev      # http://localhost:3000 (or the PORT you set)
```

## API
| Method and path | Answer |
|---|---|
| `GET /api/countries?q=&region=&sort=&page=&pageSize=` | `200 { items, total, page, pageSize, totalPages }`, `400` for an unknown region or sort |

`sort` is `name`, `population` or `area`. `page` is clamped into `1..totalPages`, `pageSize` into `1..50`.

## 60-minute interview plan
| Minutes | What to build | What to say out loud |
|---|---|---|
| 0 to 5 | Clarify: what fields, search on which fields, page size, server or client side paging? Create the app. | "Search and paging on the server, so the browser only holds one page. Dataset is a local JSON file." |
| 5 to 15 | `lib/country-logic.js` `queryCountries` (filter, sort a copy, clamp, slice) and `GET /api/countries`. Test with curl. | "Page maths: `slice((page - 1) * size, page * size)`. I clamp the page so bad input cannot break it." |
| 15 to 28 | `app/page.js`: fetch on state change, table, loading / error / empty states, region and sort selects. | "Three states again. Keep the old rows visible, dimmed, while the next page loads." |
| 28 to 40 | `hooks/useDebounce.js` and wire it to the search box. | "Debounce waits for a pause in typing. The effect cleanup cancels the previous timer." |
| 40 to 50 | `AbortController` in the fetch effect; reset to page 1 when filters change. | "Without abort, a slow old response can overwrite a newer one. Without the reset you can be on page 5 of 2." |
| 50 to 60 | Pager UI (Previous, Next, page window, "Showing 11 to 20 of 70"), accessibility, trade-offs. | "Production: keep filters in the URL, cursor pagination for big data, caching (React Query), tests." |

## Files
- `lib/countries.json` the local dataset
- `lib/country-logic.js` pure search, sort and pagination function
- `app/api/countries/route.js` the API route
- `hooks/useDebounce.js` the debounce hook
- `app/page.js` the UI (client component)
