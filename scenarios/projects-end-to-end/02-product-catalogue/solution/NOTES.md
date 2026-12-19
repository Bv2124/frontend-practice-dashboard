# Reference solution notes

The complete project is in `projects/02-product-catalogue/`.

## Walkthrough
1. `lib/products.js`: the product list (prices in cents) and `searchProducts`, one pure function for search, category, max price and sort.
2. `app/api/products/route.js`: reads and validates the query string, returns `{ products, total, categories }`.
3. `lib/cart-store.js`: the cart in `data/cart.json`. It stores only `{ productId, qty }` and builds totals from the product list. A queue serialises writes.
4. `app/api/cart/route.js` and `app/api/cart/[productId]/route.js`: add, set quantity, remove and empty. `201` on create, `400` bad input, `404` unknown.
5. `app/page.js`: debounced search, `AbortController` in the effect cleanup, loading / error / empty states, and a cart panel that replaces its state with the cart the server returns.

## Things to say out loud
- Why the filter logic is one pure function.
- Why the search is debounced and the old request is aborted.
- Why the server computes totals and the browser never sends prices.
- What you would change for production: cart per session, pagination, URL state, a database, tests.
