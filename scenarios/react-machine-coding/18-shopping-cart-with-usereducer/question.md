# Shopping cart with useReducer

Build a product list and a cart. All cart changes must go through a **reducer** (`useReducer`).

## Data (prices are integers in cents)
| Product | Price |
|---|---|
| Notebook | 450 ($4.50) |
| Headphones | 3999 ($39.99) |
| Keyboard | 5900 ($59.00) |
| Mouse | 1925 ($19.25) |
| Desk lamp | 2400 ($24.00) |

## Requirements
1. Left: the product list with an **Add to cart** button for each product.
2. Right: the cart. Each line shows name, quantity, line total and three controls: **+**, **-**, **Remove**.
3. Adding a product that is already in the cart increases its quantity (no duplicate line).
4. **-** on a line with quantity 1 removes the line.
5. A **Clear cart** button empties the cart.
6. Show `Items: N` (sum of quantities) and `Subtotal: $X.XX`.
7. Shipping line: `Free` when subtotal is at least $50.00, otherwise `$4.99`. Show a `Total` below it. (Empty cart: shipping and total are `$0.00`.)
8. An empty cart shows `Your cart is empty`.
9. The reducer lives in `cartReducer.js`, is a pure function and throws on an unknown action type.

## Acceptance checklist
- [ ] Empty cart text is visible at first, Clear cart is disabled.
- [ ] Add Notebook twice: one line, quantity `2`, line total `$9.00`.
- [ ] Add Headphones: Items `3`, Subtotal `$48.99`, Shipping `$4.99`, Total `$53.98`.
- [ ] Add Notebook again: Subtotal `$53.49` and Shipping becomes `Free`.
- [ ] **-** on Headphones (qty 1) removes the line.
- [ ] **Remove** on Notebook removes the whole line regardless of quantity.
- [ ] **Clear cart** empties everything.
