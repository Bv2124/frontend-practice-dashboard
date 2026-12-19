import { useState } from "react";

// The two children are finished. They have no state: they only use their props.
// ProductList calls onAdd(name) when a button is clicked.
function ProductList({ onAdd }) {
  const products = ["Apple", "Pear", "Plum"];
  return (
    <ul>
      {products.map((name) => (
        <li key={name}>
          <button onClick={() => onAdd(name)}>Add {name}</button>
        </li>
      ))}
    </ul>
  );
}

// CartSummary shows count and last, and calls onClear when Clear is clicked.
function CartSummary({ count, last, onClear }) {
  return (
    <section>
      <p>Items in cart: {count}</p>
      {last && <p>Last added: {last}</p>}
      <button onClick={onClear}>Clear cart</button>
    </section>
  );
}

export default function Shop() {
  // TODO 1: the parent owns the state. Add the list of product names here (start with an empty array):
  //         const [items, setItems] = useState([]);
  const items = [];
  void useState; // remove this line once you use useState

  // TODO 2: write handleAdd(name). Build a NEW array: setItems((list) => [...list, name]);
  //         (do not use push, it changes the old array)
  // TODO 3: write handleClear(). It empties the list: setItems([]);

  return (
    <div>
      {/* TODO 4: pass the callback down:  <ProductList onAdd={handleAdd} /> */}
      <ProductList onAdd={() => {}} />
      {/* TODO 5: pass data and the callback down: count={items.length} last={items.at(-1)} onClear={handleClear} */}
      <CartSummary count={0} onClear={() => {}} />
    </div>
  );
}
