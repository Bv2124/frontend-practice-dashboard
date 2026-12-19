import { useState } from "react";
import { PRODUCTS, CATEGORIES } from "./products";
import "./styles.css";

const money = (cents) => `$${(cents / 100).toFixed(2)}`;

// TODO: comparator functions keyed by the select value, for example
// "price-asc": (a, b) => a.price - b.price. "featured" means: keep the original order.
const SORTS = {};

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState({}); // { [productId]: quantity }

  // TODO: derive `visible` from PRODUCTS, query, category and sort. Do NOT store it in state.
  // Hint: filter by category, filter by name (toLowerCase + includes), then sort a COPY.
  const visible = PRODUCTS;

  // TODO: add one of this product (functional update): { ...c, [id]: (c[id] ?? 0) + 1 }
  function addToCart(id) {}

  // TODO: remove the product's entry from the cart (copy the object, then delete the key).
  function removeFromCart(id) {}

  // TODO: derive cartLines ([{ ...product, qty }]), itemCount and total from `cart`.
  const cartLines = [];
  const itemCount = 0;
  const total = 0;

  return (
    <main className="store">
      <section>
        <h1>Store</h1>
        <div className="controls">
          <div>
            <label htmlFor="search">Search</label>
            {/* TODO: make controlled (value + onChange) */}
            <input id="search" type="search" placeholder="Search products" />
          </div>
          <div>
            <label htmlFor="category">Category</label>
            {/* TODO: make controlled */}
            <select id="category">
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="sort">Sort</label>
            {/* TODO: make controlled */}
            <select id="sort">
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </div>

        {/* TODO: show "No products match your filters" when visible is empty */}
        <ul className="grid plain">
          {visible.map((p) => (
            <li key={p.id} className="product">
              <div
                className="thumb"
                style={{ background: `linear-gradient(135deg, hsl(${p.hue} 70% 62%), hsl(${p.hue + 40} 70% 42%))` }}
                aria-hidden="true"
              />
              <strong>{p.name}</strong>
              <span className="muted">{p.category}</span>
              <span>{money(p.price)}</span>
              <button type="button" onClick={() => addToCart(p.id)}>Add to cart</button>
            </li>
          ))}
        </ul>
      </section>

      <aside className="card">
        <h2>Cart ({itemCount} items)</h2>
        {/* TODO: list cartLines with name, qty and a Remove button. Empty: "Cart is empty" */}
        <p><strong>Total: {money(total)}</strong></p>
      </aside>
    </main>
  );
}
