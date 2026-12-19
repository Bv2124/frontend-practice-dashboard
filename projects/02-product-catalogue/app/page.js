"use client";
/**
 * WHAT:  The shop page: search box, category and sort filters, product grid and a cart panel.
 * WHY:   A classic "build a small shop" round. Interviewers watch for debounced search,
 *        cancelled stale requests, loading / error / empty states and immutable state updates.
 * HOW:
 *   1. Filter values live in state. A debounced copy of the search text drives the fetch.
 *   2. One effect fetches /api/products whenever a filter changes and cancels the previous call.
 *   3. The cart is loaded once. Every cart call returns the full cart, which replaces local state.
 * EDGE CASES: no results, slow network, a failing API, double-clicking "Add to cart".
 */
import { useEffect, useState } from "react";

const money = (cents) => `$${(cents / 100).toFixed(2)}`;

export default function Page() {
  // Filter state
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("relevance");
  const [maxPrice, setMaxPrice] = useState("");

  // Product list state: three UI states (loading, error, data) plus "empty" when data is [].
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Cart state
  const [cart, setCart] = useState({ items: [], totalItems: 0, totalCents: 0 });
  const [busyId, setBusyId] = useState(""); // which product button is waiting for the server

  // STEP 1: debounce the search text. Typing "mouse" should send ONE request, not five.
  // INTERVIEW TIP: the cleanup function cancels the old timer, that is what makes it a debounce.
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(timer);
  }, [query]);

  // STEP 2: fetch products whenever a filter changes.
  useEffect(() => {
    // AbortController cancels the previous request. COMMON MISTAKE: without it, a slow old
    // response can arrive AFTER a newer one and overwrite the right results (a race condition).
    const controller = new AbortController();
    const params = new URLSearchParams();
    if (debouncedQuery.trim()) params.set("q", debouncedQuery.trim());
    if (category) params.set("category", category);
    if (sort !== "relevance") params.set("sort", sort);
    if (maxPrice !== "") params.set("maxPrice", maxPrice);

    setLoading(true);
    setError("");
    fetch(`/api/products?${params}`, { signal: controller.signal })
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || "Could not load products");
        return data;
      })
      .then((data) => {
        setProducts(data.products);
        setCategories(data.categories);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === "AbortError") return; // a newer request replaced this one: ignore
        setError(err.message);
        setLoading(false);
      });
    return () => controller.abort();
  }, [debouncedQuery, category, sort, maxPrice]);

  // STEP 3: load the cart once when the page opens.
  useEffect(() => {
    fetch("/api/cart")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("Could not load the cart"))))
      .then(setCart)
      .catch((err) => setError(err.message));
  }, []);

  // One helper for every cart request, so errors are handled in one place.
  async function cartCall(url, options) {
    const res = await fetch(url, { headers: { "Content-Type": "application/json" }, ...options });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Cart request failed");
    return data;
  }

  async function addToCart(product) {
    setBusyId(product.id); // disable the button so a double click cannot add twice
    try {
      setCart(await cartCall("/api/cart", { method: "POST", body: JSON.stringify({ productId: product.id, qty: 1 }) }));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId("");
    }
  }

  async function changeQty(item, qty) {
    try {
      setCart(await cartCall(`/api/cart/${item.product.id}`, { method: "PATCH", body: JSON.stringify({ qty }) }));
    } catch (err) {
      setError(err.message);
    }
  }

  async function removeItem(item) {
    try {
      setCart(await cartCall(`/api/cart/${item.product.id}`, { method: "DELETE" }));
    } catch (err) {
      setError(err.message);
    }
  }

  async function clearAll() {
    try {
      setCart(await cartCall("/api/cart", { method: "DELETE" }));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main>
      <h1>Product catalogue</h1>

      <div className="filters">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products..." aria-label="Search products" />
        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category">
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort">
          <option value="relevance">Sort: default</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="name">Name</option>
        </select>
        <input type="number" min="0" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Max $" aria-label="Maximum price in dollars" />
      </div>

      {error && <p className="error" role="alert">{error}</p>}

      <div className="layout">
        <section aria-label="Products">
          {loading && <p className="muted">Loading...</p>}
          {!loading && !error && products.length === 0 && <p className="muted">No products match your filters.</p>}
          <div className="grid">
            {products.map((product) => (
              <article className="card" key={product.id}>
                <span className="badge">{product.category}</span>
                <h2>{product.name}</h2>
                <p>{product.description}</p>
                <span className="price">{money(product.priceCents)}</span>
                <button onClick={() => addToCart(product)} disabled={busyId === product.id}>Add to cart</button>
              </article>
            ))}
          </div>
        </section>

        <aside aria-label="Cart">
          <h2>Cart ({cart.totalItems})</h2>
          {cart.items.length === 0 && <p className="muted">Your cart is empty.</p>}
          <ul>
            {cart.items.map((item) => (
              <li key={item.product.id}>
                <strong>{item.product.name}</strong>
                <div className="qty">
                  <button className="small" onClick={() => changeQty(item, item.qty - 1)} disabled={item.qty <= 1} aria-label={`Decrease ${item.product.name}`}>-</button>
                  <span>{item.qty}</span>
                  <button className="small" onClick={() => changeQty(item, item.qty + 1)} aria-label={`Increase ${item.product.name}`}>+</button>
                  <span>{money(item.lineCents)}</span>
                  <button className="link" onClick={() => removeItem(item)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
          <div className="total"><span>Total</span><span>{money(cart.totalCents)}</span></div>
          <button onClick={clearAll} disabled={cart.items.length === 0}>Empty cart</button>
        </aside>
      </div>
    </main>
  );
}
