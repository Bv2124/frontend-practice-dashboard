# Movie or countries explorer with debounce search and pagination

Build an explorer end to end in **60 minutes**. This reference solution uses **countries** (a local JSON dataset of 70 countries). You may use movies instead if you prefer: the skills are the same. **No external API.**

## Requirements
1. A **search box** that matches name, capital or country code. It must be **debounced** (about 350 ms): typing "norway" sends one request, not six.
2. A **region filter** and a **sort** (name, population, area).
3. A **paginated table**: 10 rows per page, Previous / Next buttons, a window of page numbers, and the text "Showing 11 to 20 of 70".
4. Searching, paging and sorting happen on the **server** (a route handler reading the local dataset), so the browser only holds one page.
5. Changing the search, region or sort goes back to **page 1**.
6. Loading, error and empty ("No countries match") states. Keep the old rows visible (dimmed) while the next page loads.
7. Handle **stale responses**: if the user types fast, an old slow response must never replace a newer one.

## Examples
| Request | Result |
|---|---|
| `GET /api/countries` | page 1 of 70, 7 pages, sorted by name |
| `GET /api/countries?q=nor` | Norway (and any other match), `totalPages: 1` |
| `GET /api/countries?region=Europe&sort=population` | European countries, largest first |
| `GET /api/countries?page=999` | clamped to the last page (not an error, not empty) |
| `GET /api/countries?region=Mars` | `400` |

## How to practise
- Try it in your own editor first, using the plan in `projects/08-countries-explorer/README.md` as a time budget (read only the timeline, not the code).
- Then use **Install & Run** on the *Try it* tab to run the reference solution, and compare.
