/**
 * The finished UI. Read it to see how useCart() and useCartDispatch() are used.
 */
import { memo } from "react";
import "./styles.css";
import { PRODUCTS } from "./products";
import { CartProvider, useCart, useCartDispatch } from "./CartContext";
import { selectCount, selectTotal } from "./cartReducer";

// This component only DISPATCHES. With split contexts it renders once.
const ProductList = memo(function ProductList() {
  const dispatch = useCartDispatch();
  console.log("ProductList render");
  return (
    <section className="panel">
      <h2>Products</h2>
      <ul>
        {PRODUCTS.map((p) => (
          <li key={p.id}>
            <span>
              {p.name} <span className="muted">${p.price}</span>
            </span>
            <button onClick={() => dispatch({ type: "add", product: p })}>Add</button>
          </li>
        ))}
      </ul>
    </section>
  );
});

function Cart() {
  const { items } = useCart();
  const dispatch = useCartDispatch();
  return (
    <section className="panel">
      <h2>Cart ({selectCount(items)})</h2>
      {items.length === 0 ? (
        <p className="muted">The cart is empty.</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <span>{item.name}</span>
              <span className="qty">
                <button onClick={() => dispatch({ type: "setQty", id: item.id, qty: item.qty - 1 })}>-</button>
                {item.qty}
                <button onClick={() => dispatch({ type: "setQty", id: item.id, qty: item.qty + 1 })}>+</button>
                <button className="danger" onClick={() => dispatch({ type: "remove", id: item.id })}>
                  x
                </button>
              </span>
            </li>
          ))}
        </ul>
      )}
      <p className="total">
        <span>Total</span>
        <span>${selectTotal(items)}</span>
      </p>
      <button onClick={() => dispatch({ type: "clear" })} disabled={items.length === 0}>
        Clear cart
      </button>
    </section>
  );
}

export default function App() {
  return (
    <CartProvider>
      <main className="layout">
        <h1>Shop</h1>
        <ProductList />
        <Cart />
      </main>
    </CartProvider>
  );
}
