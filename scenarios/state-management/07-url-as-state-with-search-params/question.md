# URL as state with search params

Make the **URL the source of truth** for a product list: search text, category, sort order and page all live in the query string (`?q=mouse&category=games&sort=desc&page=2`). A shared link, a refresh or the back button must restore the exact same view.

The app runs in an in-memory router and shows a fake **address bar**. Its "Reload" button remounts the whole page with the same URL, to prove that the state survives a reload.

## Files
| File | Your job |
|---|---|
| `useProductFilters.js` | A hook that reads, validates and updates the URL params |
| `data.js` | Given. The products and the `getProducts(filters)` function |
| `App.js` | Given. Router, address bar and the list UI that uses your hook |

## Requirements
1. `useProductFilters()` returns `{ filters, setQuery, setCategory, setSort, setPage, clear }`.
2. `filters` is `{ q, category, sort, page }` with defaults `q = ""`, `category = "all"`, `sort = "asc"`, `page = 1`.
3. **Validate** what comes from the URL: unknown category becomes `all`, sort other than `desc` becomes `asc`, page that is not a positive integer becomes `1`.
4. Setters keep the other params. A value equal to its default is **removed** from the URL (so a clean state has no query string).
5. Changing `q`, `category` or `sort` **resets the page** to 1 (the page param is removed).
6. `setQuery` uses `replace` (no history entry per keystroke). The other setters push a normal history entry, so Back works.
7. `clear()` removes all params.

## Expected behaviour
| Action | URL afterwards |
|---|---|
| Initial | `/products` |
| Type `mo` in search | `/products?q=mo` |
| Pick category `games` | `/products?q=mo&category=games` |
| Go to page 2 | `/products?q=mo&category=games&page=2` |
| Change sort to `desc` | `/products?q=mo&category=games&sort=desc` (page reset) |
| Open `/products?category=oops&page=-4` | treated as category `all`, page `1` |
| Click **Reload** | same results, same filters |
