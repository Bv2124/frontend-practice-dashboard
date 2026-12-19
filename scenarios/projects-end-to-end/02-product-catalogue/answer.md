# Product catalogue with search, filter and cart

**A catalogue page** lets users narrow a list down (search, filter, sort) and collect items in a cart. The interesting parts are the data flow: who filters, who owns the cart, and who computes the total.

## Analogy
A shop assistant. You tell them what you want (the filters), they bring the matching items from the stock room (the server), and the till (the server again) adds up the bill. You never type in the prices yourself.

## Key points
- **One pure function** does the search, filter and sort (`searchProducts`). It never mutates the source array (`filter`, then `[...copy].sort()`).
- **Debounce** the search input (about 300 ms), so typing "mouse" sends one request.
- **Cancel stale requests** with `AbortController` in the effect cleanup. Without it a slow old response can arrive last and show the wrong results (a race condition).
- Always handle the states: **loading, error, empty**.
- **The server owns the cart and the prices.** The cart file stores only `{ productId, qty }`. The server joins it with the product list and computes totals, so the browser cannot cheat.
- Every cart call returns the **whole cart**, so the UI replaces its state and never has to guess the total.
- Use **integer cents** for money and format only when displaying.
- Validate query strings and bodies: `400` bad input, `404` unknown product or line, `201` on create.
- A **write queue** and a temp-file-then-rename write stop two requests from corrupting the file.

## What to say in the interview
"I build in layers. First the product data and one pure search function, then `GET /api/products` with validation, then the grid with debounced search and AbortController, then the cart API. The server stores only ids and quantities and computes the total from its own prices. For production I would use a database, a cart per session or user, pagination, filters in the URL, and tests on the search function."

## Common mistakes
- Filtering in the browser only, so the API cannot be reused or scaled.
- No debounce, so every key press sends a request.
- No request cancellation, so old responses overwrite new ones.
- Trusting a price sent by the client.
- Using floats for money (`0.1 + 0.2`).
- Calling `sort()` on the original array and changing the data for everyone.
- Letting the user click "Add to cart" twice while the first request is still running.
- Using the array index as a `key` in the product list.

## Common follow-up questions
- How would you add pagination, and why is `offset` bad for big lists compared with a cursor?
- How would you store filters in the URL (`useSearchParams`) so a link can be shared?
- How would you move from one shared cart to a cart per session?
- How would you add stock levels and stop overselling?
- How would you test `searchProducts` and the cart routes?
