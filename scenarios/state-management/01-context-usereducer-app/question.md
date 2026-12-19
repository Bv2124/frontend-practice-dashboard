# Context + useReducer app (shopping cart)

Build a small shopping cart with **React Context** and **`useReducer`**, no external library.
The UI is already written for you. You write the **reducer**, the **context provider** and the **hooks**.

## Files
| File | Your job |
|---|---|
| `cartReducer.js` | The pure reducer, the initial state and two selectors (`selectTotal`, `selectCount`) |
| `CartContext.js` | `CartProvider`, `useCart()` and `useCartDispatch()` |
| `App.js`, `products.js` | Finished UI and data. Read them to see how your hooks are used |

## Requirements
1. State shape: `{ items: [{ id, name, price, qty }] }`.
2. Actions (each is `{ type, ... }`):
   - `add` with `{ product }`: add the product with `qty: 1`, or increase `qty` by 1 if it is already in the cart.
   - `setQty` with `{ id, qty }`: set the quantity. If `qty` is `0` or less, remove the item.
   - `remove` with `{ id }`: remove the item.
   - `clear`: empty the cart.
   - Any other type: throw an `Error` (a typo should be loud, not silent).
3. The reducer must be **pure**: no mutation, no side effects, same input gives same output.
4. Provide the **state** and the **dispatch** through two separate contexts.
5. `useCart()` and `useCartDispatch()` throw a helpful error if used outside `CartProvider`.
6. `selectTotal(items)` returns the price total, `selectCount(items)` returns the total number of units.

## Expected behaviour
| Action | Cart after |
|---|---|
| `add` Keyboard | Keyboard x1 |
| `add` Keyboard again | Keyboard x2 |
| `setQty` Keyboard to `0` | cart is empty |
| `add` Mouse, `add` Cable, `remove` Mouse | Cable x1 |

The product list uses only `dispatch`. Open the console: it logs `ProductList render` when the page mounts (twice in dev because of StrictMode) but NOT on every cart change.
