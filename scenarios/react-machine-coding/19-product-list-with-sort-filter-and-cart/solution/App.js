/**
 * WHAT:  A storefront with search, category filter, sorting and a small cart.
 * WHY:   Tests derived state (filter + sort pipeline), immutability (sort mutates!),
 *        controlled inputs and a sensible cart data shape.
 * HOW:
 *   1. State = the controls (query, category, sort) and the cart. Nothing else.
 *   2. `visible` = PRODUCTS -> filter category -> filter text -> sort a copy.
 *   3. Cart is an { id: qty } map; lines and total are derived from it.
 * EDGE CASES: no matches, same product added twice, case-insensitive search,
 *             filters changing while the cart has items.
 */
import { useMemo, useState } from "react";
import { PRODUCTS, CATEGORIES } from "./products";
import "./styles.css";

const money = (cents) => `$${(cents / 100).toFixed(2)}`;

// STEP 1: comparators in a lookup object. `null` means "keep the original order".
const SORTS = {
  featured: null,
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name),
};

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState({}); // { [productId]: quantity }

  // STEP 2: derived list. INTERVIEW TIP: "the visible list is derived, not stored,
  // so it can never be out of sync with the controls".
  // useMemo is optional with 10 items; it matters when the list is large.
  const visible = useMemo(() => {
    const text = query.trim().toLowerCase();
    const filtered = PRODUCTS.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        p.name.toLowerCase().includes(text)
    );
    const compare = SORTS[sort];
    // COMMON MISTAKE: PRODUCTS.sort(...) reorders the source array for good.
    // `filtered` is already a fresh array, so sorting it is safe.
    return compare ? filtered.sort(compare) : filtered;
  }, [query, category, sort]);

  // STEP 3: cart actions with functional updates (always based on the latest cart).
  function addToCart(id) {
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  }

  function removeFromCart(id) {
    setCart((c) => {
      const next = { ...c }; // copy first, so we never mutate state
      delete next[id];
      return next;
    });
  }

  // STEP 4: derive cart lines and totals from the map.
  const cartLines = PRODUCTS.filter((p) => cart[p.id]).map((p) => ({ ...p, qty: cart[p.id] }));
  const itemCount = cartLines.reduce((sum, l) => sum + l.qty, 0);
  const total = cartLines.reduce((sum, l) => sum + l.price * l.qty, 0);

  return (
    <main className="store">
      <section>
        <h1>Store</h1>
        <div className="controls">
          <div>
            <label htmlFor="search">Search</label>
            <input
              id="search"
              type="search"
              placeholder="Search products"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="category">Category</label>
            <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="sort">Sort</label>
            <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </div>

        {visible.length === 0 ? (
          <p className="muted" role="status">No products match your filters</p>
        ) : (
          <ul className="grid plain">
            {visible.map((p) => (
              // COMMON MISTAKE: index as key. The list is filtered and sorted, so use the id.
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
        )}
      </section>

      <aside className="card" aria-label="Cart">
        <h2>Cart ({itemCount} items)</h2>
        {cartLines.length === 0 ? (
          <p className="muted">Cart is empty</p>
        ) : (
          <ul className="plain">
            {cartLines.map((l) => (
              <li key={l.id} className="line">
                <span>{l.name} x{l.qty}</span>
                <button type="button" aria-label={`Remove ${l.name}`} onClick={() => removeFromCart(l.id)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
        <p><strong>Total: {money(total)}</strong></p>
      </aside>
    </main>
  );
}
