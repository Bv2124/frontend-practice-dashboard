# usePagination

Write a hook `usePagination({ totalItems, pageSize, initialPage, siblingCount })` that handles the maths of client-side pagination: which page you are on, which slice to show, and which page buttons to render (with `...` gaps). The demo uses it for two lists with a shared `Pager` component: users (5 per page) and products (10 per page, changeable).

You edit **`usePagination.js`**. `App.js` is the demo and is already finished.

## API

```js
const {
  page, totalPages, pageSize,
  startIndex, endIndex,
  hasNext, hasPrev,
  setPage, next, prev, first, last,
  pageNumbers,
} = usePagination({ totalItems, pageSize = 10, initialPage = 1, siblingCount = 1 })
```

| Result | Meaning |
|---|---|
| `page` | Current page, 1-based, always between `1` and `totalPages`. |
| `totalPages` | `Math.max(1, Math.ceil(totalItems / pageSize))`. |
| `startIndex`, `endIndex` | Slice bounds: `items.slice(startIndex, endIndex)`. `endIndex` is exclusive. |
| `hasNext`, `hasPrev` | Whether `next` / `prev` can move. |
| `setPage(n)` | Go to page `n`, clamped into range. |
| `next`, `prev`, `first`, `last` | Convenience functions. |
| `pageNumbers` | Array for the page buttons: numbers and the string `"..."`. |

## `pageNumbers` examples (`siblingCount = 1`, `totalPages = 20`)
| `page` | `pageNumbers` |
|---|---|
| 1 | `[1, 2, 3, 4, 5, "...", 20]` |
| 4 | `[1, "...", 3, 4, 5, "...", 20]` |
| 10 | `[1, "...", 9, 10, 11, "...", 20]` |
| 20 | `[1, "...", 16, 17, 18, 19, 20]` |
| any page, `totalPages = 5` | `[1, 2, 3, 4, 5]` |

## Requirements
1. Only the page number is state; everything else is derived.
2. `page` is clamped: `setPage(99)` goes to the last page, `setPage(0)` to page 1.
3. If `totalItems` or `pageSize` shrink so the current page no longer exists, the returned `page` is clamped (no empty page).
4. `totalPages` is at least 1, even with 0 items.
5. `endIndex` never exceeds `totalItems` (last page may be shorter).

## Expected behaviour
| Input | Result |
|---|---|
| `totalItems = 95`, `pageSize = 10` | `totalPages = 10`; page 10 shows items 90 to 94 (`startIndex 90`, `endIndex 95`) |
| `totalItems = 0` | `totalPages = 1`, `startIndex 0`, `endIndex 0` |
| On page 1 | `hasPrev = false` |
