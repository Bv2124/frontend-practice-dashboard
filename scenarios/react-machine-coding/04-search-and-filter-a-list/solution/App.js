/**
 * WHAT:  A product list with a text search, a category dropdown and an "in stock" checkbox.
 * WHY:   Shows whether you understand derived data: store the inputs, compute the result.
 *        Also tests controlled inputs and handling of empty states.
 * HOW:
 *   1. Three controlled inputs live in state: query, category, inStockOnly.
 *   2. During render, one filter() call applies all conditions with AND.
 *   3. The count, the empty message and the Clear button all read from that result.
 * EDGE CASES: extra spaces, upper case, no matches, singular "1 result", nothing to clear.
 * COMPLEXITY: O(n) per render. Fine for thousands of rows; debounce + memo beyond that.
 */
import { useState } from "react";
import { PRODUCTS, CATEGORIES } from "./data";
import "./styles.css";

export default function App() {
  // STEP 1: state holds only what the USER controls (the filter values).
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [inStockOnly, setInStockOnly] = useState(false);

  // STEP 2: derive the visible list. Normalise the query once, not once per product.
  // Analogy: the shelves never change, the screen is just a view of them.
  // COMMON MISTAKE: useEffect(() => setFiltered(...)). That is a second source of truth
  // and costs an extra render. If you can compute it, compute it.
  const needle = query.trim().toLowerCase();
  const visible = PRODUCTS.filter((product) => {
    const matchesName = product.name.toLowerCase().includes(needle);
    const matchesCategory = category === "All" || product.category === category;
    const matchesStock = !inStockOnly || product.inStock;
    return matchesName && matchesCategory && matchesStock;
  });

  // STEP 3: "Clear filters" only has to reset the three inputs.
  const hasFilters = query !== "" || category !== "All" || inStockOnly;
  function clearFilters() {
    setQuery("");
    setCategory("All");
    setInStockOnly(false);
  }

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

        <select
          aria-label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {CATEGORIES.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>

        <label>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
          />{" "}
          In stock only
        </label>

        <button type="button" onClick={clearFilters} disabled={!hasFilters}>
          Clear filters
        </button>
      </div>

      {/* STEP 4: aria-live lets screen readers hear the count change. */}
      <p className="muted" aria-live="polite">
        {visible.length} {visible.length === 1 ? "result" : "results"}
      </p>

      {/* STEP 5: always handle the empty state. */}
      {visible.length === 0 ? (
        <p>No products match your filters.</p>
      ) : (
        <ul>
          {visible.map((product) => (
            <li key={product.id}>
              <span>{product.name}</span>
              <span className="badge">{product.category}</span>
              {!product.inStock && <span className="out">Out of stock</span>}
              <span className="price">${product.price}</span>
            </li>
          ))}
        </ul>
      )}
      {/* INTERVIEW TIP: for 50,000 rows I would debounce `query`, wrap the filter in
          useMemo and virtualise the list. For 10 items, plain code is the right answer. */}
    </main>
  );
}
