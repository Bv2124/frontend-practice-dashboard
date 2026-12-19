import { useState } from "react";
import { MemoryRouter, Route, Routes, useLocation, Navigate } from "react-router-dom";
import "./styles.css";
import { CATEGORIES, getProducts } from "./data";
import { useProductFilters } from "./useProductFilters";

// A fake address bar so you can SEE the URL (the in-memory router has no real one).
// "Reload" remounts the whole app with the current URL, like pressing F5.
function AddressBar({ onReload }) {
  const location = useLocation();
  const url = location.pathname + location.search;
  return (
    <div className="addressbar">
      <code>{url}</code>
      <button onClick={() => onReload(url)}>Reload</button>
    </div>
  );
}

function ProductsPage() {
  const { filters, setQuery, setCategory, setSort, setPage, clear } = useProductFilters();
  const { items, total, totalPages, page } = getProducts(filters);

  return (
    <section className="panel">
      <div className="controls">
        <input
          type="search"
          value={filters.q}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products"
          aria-label="Search products"
        />
        <select value={filters.category} onChange={(e) => setCategory(e.target.value)} aria-label="Category">
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select value={filters.sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort by price">
          <option value="asc">price: low to high</option>
          <option value="desc">price: high to low</option>
        </select>
        <button onClick={clear}>Clear</button>
      </div>

      <p className="muted">{total} result(s)</p>
      {items.length === 0 ? (
        <p className="muted">No products match.</p>
      ) : (
        <ul>
          {items.map((p) => (
            <li key={p.id}>
              <span>
                {p.name} <span className="muted">({p.category})</span>
              </span>
              <span className="price">${p.price}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="pager">
        <button onClick={() => setPage(page - 1)} disabled={page <= 1}>
          Prev
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button onClick={() => setPage(page + 1)} disabled={page >= totalPages}>
          Next
        </button>
      </div>
    </section>
  );
}

export default function App() {
  // `session.key` changes on "Reload", which remounts the router and ALL component state.
  const [session, setSession] = useState({ key: 0, url: "/products" });

  return (
    <MemoryRouter key={session.key} initialEntries={[session.url]}>
      <main className="layout single">
        <h1>Products</h1>
        <AddressBar onReload={(url) => setSession((s) => ({ key: s.key + 1, url }))} />
        <Routes>
          <Route path="/products" element={<ProductsPage />} />
          <Route path="*" element={<Navigate to="/products" replace />} />
        </Routes>
      </main>
    </MemoryRouter>
  );
}
