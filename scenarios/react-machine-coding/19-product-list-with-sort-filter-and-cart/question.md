# Product list with sort, filter and cart

Build a small storefront. The 10 products are in `products.js` (already provided): `id`, `name`, `category`, `price` (cents) and a `hue` number used to paint a gradient thumbnail.

## Requirements
1. Show products as cards: gradient thumbnail, name, category, price (`$12.50`) and an **Add to cart** button.
2. **Search** box: filters by name, case-insensitive, live as you type.
3. **Category** select: `All`, `Audio`, `Computing`, `Home`. Combines with the search (both must match).
4. **Sort** select: `Featured` (original order), `Price: low to high`, `Price: high to low`, `Name A-Z`.
5. When nothing matches show `No products match your filters`.
6. A cart panel shows each product in the cart with quantity and a **Remove** button, plus `Cart (N items)` and `Total: $X.XX`. Adding the same product again increases its quantity.
7. The original `PRODUCTS` array must never be reordered or mutated.
8. Filtering/sorting must not change the cart.

## Acceptance checklist
- [ ] All 10 products visible on load, sorted as `Featured`.
- [ ] Typing `key` leaves only the keyboard (case does not matter).
- [ ] Category `Audio` shows only audio products; combining with search narrows further.
- [ ] `Price: low to high` orders by price ascending; switching back to `Featured` restores the original order.
- [ ] A search with no matches shows the empty message.
- [ ] Add the same product twice: one cart line with quantity 2 and the correct total.
- [ ] Changing a filter does not empty the cart. **Remove** deletes the cart line.
