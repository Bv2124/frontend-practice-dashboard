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

// Prices are integer cents. Format only when displaying.
const money = (cents) => `$${(cents / 100).toFixed(2)}`;

export default function App() {
  const [cart, dispatch] = useReducer(cartReducer, initialCart);

  // TODO: derive these from `cart` with reduce (do not put them in state):
  const itemCount = 0; // sum of qty
  const subtotal = 0; // sum of price * qty
  // TODO: shipping is 0 when subtotal >= 5000 (show "Free"), otherwise 499. Empty cart: 0.
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <main className="shop">
      <section>
        <h1>Products</h1>
        <ul className="plain">
          {PRODUCTS.map((p) => (
            <li key={p.id} className="line">
              <span>{p.name} <span className="muted">{money(p.price)}</span></span>
              <button type="button" onClick={() => dispatch({ type: "add", product: p })}>
                Add to cart
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h1>Cart</h1>
        {/* TODO: show "Your cart is empty" when there are no lines */}
        <ul className="plain">
          {/* TODO: render one <li> per cart line: name, qty, line total, and +, -, Remove buttons
              that dispatch increment / decrement / remove with the line's id */}
        </ul>

        <p>Items: {itemCount}</p>
        <p>Subtotal: {money(subtotal)}</p>
        <p>Shipping: {money(shipping)}</p>
        <p><strong>Total: {money(total)}</strong></p>

        {/* TODO: dispatch { type: "clear" } and disable when the cart is empty */}
        <button type="button">Clear cart</button>
      </section>
    </main>
  );
}
