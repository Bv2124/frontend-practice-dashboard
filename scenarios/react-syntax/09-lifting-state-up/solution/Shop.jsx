import { useState } from "react";

/**
 * WHAT:  A tiny shop. ProductList adds products, CartSummary shows the cart.
 *        They are siblings, so the cart state lives in their parent, Shop.
 * WHY:   "Lifting state up" is the official React answer to shared state, and the
 *        first step before context or a store.
 * HOW:
 *   1. Children are simple: they only get props.
 *   2. Shop owns ONE state: the list of added product names.
 *   3. Shop passes callbacks down (onAdd, onClear) so children can ask for changes.
 *   4. Shop passes data down (count, last) so the other child can display it.
 * EDGE CASES: an empty cart shows no "Last added" line.
 */

// A child with no state: it only reports clicks upwards through onAdd.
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

// Another child with no state: it only shows data it receives and reports Clear upwards.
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
  // STEP 1: the ONE place the cart lives. Analogy: the shopping list stuck on the fridge.
  // INTERVIEW TIP: say "single source of truth" and "closest common parent".
  const [items, setItems] = useState([]);

  // STEP 2: a callback for the child to call. Build a NEW array, never push into the old one.
  // COMMON MISTAKE: items.push(name). React compares references, so it would not re-render.
  function handleAdd(name) {
    setItems((list) => [...list, name]);
  }

  // STEP 3: a second callback, for the other child.
  function handleClear() {
    setItems([]);
  }

  // STEP 4: data goes DOWN as props, events come UP as callbacks.
  return (
    <div>
      <ProductList onAdd={handleAdd} />
      <CartSummary count={items.length} last={items.at(-1)} onClear={handleClear} />
    </div>
  );
}
