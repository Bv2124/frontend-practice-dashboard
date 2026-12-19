# Product catalogue with search, filter and cart (Next.js + route handlers + JSON file)

A complete reference solution. Products are a fixed in-memory list. The cart is stored in `data/cart.json` (created on first use). No database, no external service.

```bash
npm install
npm run dev      # http://localhost:3000 (or the PORT you set)
```

## 60-minute interview plan
| Minutes | What to build | What to say out loud |
|---|---|---|
| 0 to 5 | Clarify: fields, "is the cart per user?", "do we need checkout?". Create the Next.js app. | "I will do browse + search first, then filters and sort, then the cart. Checkout is out of scope." |
| 5 to 15 | `lib/products.js` (data + `searchProducts`) and `GET /api/products`. Test with curl. | "One pure function holds the filter logic. Prices are integer cents." |
| 15 to 30 | `app/page.js`: product grid, search box with debounce, category and sort selects. Loading, error, empty states. | "Debounce so typing sends one request. Abort the old request so a slow response cannot overwrite a newer one." |
| 30 to 45 | `lib/cart-store.js`, `/api/cart` and `/api/cart/[productId]`. Cart panel: add, change quantity, remove, total. | "The server computes the total from its own prices. The browser only sends ids and quantities." |
| 45 to 55 | Validation (400 / 404), disable buttons while saving, `maxPrice` filter, basic styling. | "Validate query strings and bodies on the server, even if the UI already limits them." |
| 55 to 60 | Trade-offs and next steps. | "One shared cart is for the demo. Next: cart per session, pagination, URL state for filters, tests." |

## Files
- `lib/products.js` product list and `searchProducts` (search, filter, sort)
- `lib/cart-store.js` JSON file cart with a write queue
- `app/api/products/route.js` search endpoint with query validation
- `app/api/cart/route.js` read, add and empty the cart
- `app/api/cart/[productId]/route.js` change quantity and remove a line
- `app/page.js` the UI (client component)

## Try it with curl
```bash
curl "http://localhost:3000/api/products?q=coffee&sort=price-asc"
curl -X POST http://localhost:3000/api/cart -H "Content-Type: application/json" -d '{"productId":"p5","qty":2}'
curl -X PATCH http://localhost:3000/api/cart/p5 -H "Content-Type: application/json" -d '{"qty":3}'
curl -X DELETE http://localhost:3000/api/cart/p5
```
