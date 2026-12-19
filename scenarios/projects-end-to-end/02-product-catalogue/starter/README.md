# Your workspace

Build the app in your own folder or editor. Suggested order:

1. A product list in memory and one pure `searchProducts({ q, category, sort, maxPrice })` function
2. `GET /api/products` with query validation (`400` for a bad category or sort)
3. The product grid with a debounced search box, category, sort and max price, plus loading / error / empty states
4. A cart stored in a JSON file: `GET`, `POST`, `DELETE /api/cart` and `PATCH`, `DELETE /api/cart/[productId]`
5. The cart panel: add, change quantity, remove, empty, line totals and a grand total (computed by the server)
6. Polish: disable buttons while saving, helpful error messages

Time budget: 60 minutes. See `projects/02-product-catalogue/README.md` for the plan.
