# Search and filter a list

A product list is provided in `data.js` (`PRODUCTS` and `CATEGORIES`). Build a page that lets the user narrow it down with three controls that work **together**.

## Requirements
1. A search box. It filters by product **name**, case insensitive, ignoring leading and trailing spaces.
2. A category dropdown (`All`, `Electronics`, `Furniture`, `Stationery`).
3. An **In stock only** checkbox.
4. All active filters combine with AND: a product must match every one of them.
5. Show how many products match, for example `3 results` (use `1 result` for one).
6. When nothing matches, show `No products match your filters.`
7. A **Clear filters** button resets everything. It is disabled when no filter is active.
8. Out of stock products are marked with an `Out of stock` label.

## Expected behaviour
| Search | Category | In stock only | Result |
|---|---|---|---|
| (empty) | All | off | 10 results |
| `desk` | All | off | Standing Desk, Desk Lamp (2 results) |
| `  KEY  ` | All | off | Mechanical Keyboard (1 result) |
| (empty) | Furniture | on | Standing Desk, Desk Lamp, Monitor Stand |
| `pen` | Electronics | off | No products match |

## Acceptance checklist
- [ ] Typing `desk` shows exactly 2 products
- [ ] Typing in capitals (`DESK`) works the same
- [ ] Category Furniture plus **In stock only** shows 3 products
- [ ] The result count updates and uses singular for 1
- [ ] A search with no matches shows the empty message
- [ ] **Clear filters** restores all 10 and becomes disabled
