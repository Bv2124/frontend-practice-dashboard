# Product catalogue with search, filter and cart

Build a small online shop page end to end in **60 minutes**: browse products, narrow them down, and fill a cart.

## Requirements
1. Show a grid of products (name, category, description, price).
2. A **search box** (matches name and description), a **category filter**, a **sort** control and a **maximum price** filter. Filtering happens on the **server** (`GET /api/products`).
3. **Add to cart**, change the quantity, remove a line and empty the cart. The cart shows a line total and a grand total.
4. The cart is saved in a **local JSON file**, so it survives a page refresh. No database, no external service.
5. The UI shows **loading**, **error** and **empty** states (no products match, cart is empty).
6. The server validates input and answers with honest status codes.

## Expected API behaviour
| Request | Result |
|---|---|
| `GET /api/products?q=coffee&sort=price-asc` | `200`, matching products, cheapest first |
| `GET /api/products?category=nope` | `400` with an error message |
| `POST /api/cart` `{ "productId": "p5", "qty": 2 }` | `201`, the whole updated cart with totals |
| `POST /api/cart` with an unknown `productId` | `404` |
| `POST /api/cart` with `qty` 0 | `400` |
| `PATCH /api/cart/p5` `{ "qty": 3 }` | `200`, updated cart |
| `DELETE /api/cart/p5` when it is not in the cart | `404` |

Money is stored as integer **cents** to avoid floating point bugs.

## How to practise
- Try it in your own editor first, using the plan in `projects/02-product-catalogue/README.md` as a time budget (read only the timeline, not the code).
- Then use **Install & Run** on the *Try it* tab to run the reference solution, and compare.
