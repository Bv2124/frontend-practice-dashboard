import { useState } from "react";
import { PRODUCTS, CATEGORIES } from "./data";
import "./styles.css";

export default function App() {
  const [query, setQuery] = useState("");
  // TODO: add state for the selected `category` (default "All") and `inStockOnly` (default false).

  // TODO: derive `visible` from PRODUCTS using query, category and inStockOnly.
  // Hint: one .filter() callback. Search is case insensitive on product.name.
  // Do NOT store the filtered list in state.
  const visible = PRODUCTS;

  // TODO: implement clearFilters (reset all three pieces of state).
  function clearFilters() {}

  return (
    <main className="card">
      <h1>Products</h1>

      <div className="controls">
        <input
          type="search"
          aria-label="Search products"
          placeholder="Search by name"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {/* TODO: add a <select> for the category using CATEGORIES (controlled). */}
        {/* TODO: add an "In stock only" checkbox (controlled). */}
        <button type="button" onClick={clearFilters}>
          Clear filters
        </button>
      </div>

      {/* TODO: show "N results" (singular for 1). */}
      <p className="muted">{visible.length} results</p>

      {/* TODO: when `visible` is empty show "No products match your filters." */}
      <ul>
        {visible.map((product) => (
          <li key={product.id}>
            <span>{product.name}</span>
            <span className="badge">{product.category}</span>
            {/* TODO: show an "Out of stock" label when product.inStock is false. */}
            <span className="price">${product.price}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
