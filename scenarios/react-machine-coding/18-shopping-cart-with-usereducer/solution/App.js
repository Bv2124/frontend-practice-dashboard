/**
 * WHAT:  A product list plus a cart driven by useReducer, with derived totals.
 * WHY:   Shows reducer thinking, immutable updates and "derive, do not store".
 * HOW:
 *   1. The reducer (cartReducer.js) owns every transition.
 *   2. Components only dispatch small action objects.
 *   3. itemCount, subtotal, shipping and total are computed while rendering.
 *   4. Money is stored as integer cents and formatted at the edge.
 * EDGE CASES: empty cart, free-shipping threshold, quantity reaching 0.
 */
import { useReducer } from "react";
import { cartReducer, initialCart } from "./cartReducer";
import "./styles.css";

const PRODUCTS = [
  { id: 1, name: "Notebook", price: 450 },
  { id: 2, name: "Headphones", price: 3999 },
  { id: 3, name: "Keyboard", price: 5900 },
  { id: 4, name: "Mouse", price: 1925 },
  { id: 5, name: "Desk lamp", price: 2400 },
];

const FREE_SHIPPING_AT = 5000; // cents
const SHIPPING_FEE = 499; // cents

// COMMON MISTAKE: float money (19.99 * 3 = 59.97000000000001). Keep cents, format last.
const money = (cents) => `$${(cents / 100).toFixed(2)}`;

export default function App() {
  // STEP 1: the reducer replaces many useState calls. dispatch never changes identity.
  const [cart, dispatch] = useReducer(cartReducer, initialCart);

  // STEP 2: derived state. If you stored these you would have to keep them in sync.
  const itemCount = cart.reduce((sum, line) => sum + line.qty, 0);
  const subtotal = cart.reduce((sum, line) => sum + line.price * line.qty, 0);
  const shipping = cart.length === 0 || subtotal >= FREE_SHIPPING_AT ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  return (
    <main className="shop">
      <section>
        <h1>Products</h1>
        <ul className="plain">
          {PRODUCTS.map((p) => (
            <li key={p.id} className="line">
              <span>
                {p.name} <span className="muted">{money(p.price)}</span>
              </span>
              {/* STEP 3: components say WHAT happened, the reducer decides the result. */}
              <button type="button" onClick={() => dispatch({ type: "add", product: p })}>
                Add to cart
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="card" aria-label="Cart">
        <h1>Cart</h1>

        {cart.length === 0 ? (
          <p className="muted">Your cart is empty</p>
        ) : (
          <ul className="plain">
            {cart.map((line) => (
              // key = the stable product id, never the array index (lines get removed).
              <li key={line.id} className="line">
                <span>
                  {line.name} <span className="muted">x{line.qty}</span>
                </span>
                <span className="row">
                  <strong>{money(line.price * line.qty)}</strong>
                  <button
                    type="button"
                    aria-label={`Increase ${line.name}`}
                    onClick={() => dispatch({ type: "increment", id: line.id })}
                  >
                    +
                  </button>
                  <button
                    type="button"
                    aria-label={`Decrease ${line.name}`}
                    onClick={() => dispatch({ type: "decrement", id: line.id })}
                  >
                    -
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove ${line.name}`}
                    onClick={() => dispatch({ type: "remove", id: line.id })}
                  >
                    Remove
                  </button>
                </span>
              </li>
            ))}
          </ul>
        )}

        <p>Items: {itemCount}</p>
        <p>Subtotal: {money(subtotal)}</p>
        <p>Shipping: {shipping === 0 && cart.length > 0 ? "Free" : money(shipping)}</p>
        <p>
          <strong>Total: {money(total)}</strong>
        </p>

        <button type="button" disabled={cart.length === 0} onClick={() => dispatch({ type: "clear" })}>
          Clear cart
        </button>
      </section>
    </main>
  );
}
