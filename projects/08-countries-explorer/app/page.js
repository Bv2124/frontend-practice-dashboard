"use client";
/**
 * WHAT:  A countries explorer: debounced search box, region filter, sort, and a paginated result table.
 * WHY:   Tests debouncing, fetching on state change, race conditions, pagination maths, and loading / empty / error UI.
 * HOW:
 *   1. `input` is what the user types. `useDebounce` turns it into `query`, which only changes after a pause.
 *   2. One effect fetches /api/countries with query, region, sort and page. Its cleanup aborts the previous request.
 *   3. Changing the search, region or sort sets the page back to 1 (otherwise you could sit on "page 5 of 2").
 *   4. The pager shows Previous / Next, a window of page numbers, and "Showing 11 to 20 of 70".
 * EDGE CASES: no results, request failure, fast typing (stale responses), keeping the old rows on screen while loading.
 */
import { useEffect, useState } from "react";
import { useDebounce } from "../hooks/useDebounce";
import { REGIONS, SORTS } from "../lib/country-logic";

const PAGE_SIZE = 10;
const number = (n) => n.toLocaleString("en-US"); // same output on server and browser

// STEP 4: up to 5 page numbers around the current page, e.g. 3 4 [5] 6 7.
function pageWindow(page, totalPages) {
  const start = Math.max(1, Math.min(page - 2, totalPages - 4));
  const end = Math.min(totalPages, start + 4);
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

export default function Page() {
  const [input, setInput] = useState("");
  const [region, setRegion] = useState("");
  const [sort, setSort] = useState("name");
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null); // { items, total, page, pageSize, totalPages }
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // STEP 1: the debounced copy of what the user typed.
  const query = useDebounce(input, 350);

  // STEP 2: fetch whenever a filter or the page changes.
  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ q: query, region, sort, page: String(page), pageSize: String(PAGE_SIZE) });
    setLoading(true);
    fetch(`/api/countries?${params}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("Could not load countries"))))
      .then((json) => {
        setData(json);
        setError("");
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === "AbortError") return; // replaced by a newer request: not an error
        setError(err.message);
        setLoading(false);
      });
    // COMMON MISTAKE: no abort. A slow old response can arrive last and overwrite the newest one.
    return () => controller.abort();
  }, [query, region, sort, page]);

  // STEP 3: any filter change goes back to page 1. The typed text does it when the DEBOUNCED value changes.
  // (The first fetch for the old page is aborted by its cleanup, and the server clamps the page anyway.)
  useEffect(() => {
    setPage(1);
  }, [query, region, sort]);

  const from = data && data.total > 0 ? (data.page - 1) * data.pageSize + 1 : 0;
  const to = data ? Math.min(data.total, data.page * data.pageSize) : 0;

  return (
    <main>
      <h1>Countries Explorer</h1>

      <div className="filters">
        <input type="search" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Search name, capital or code" aria-label="Search countries" />
        <select value={region} onChange={(e) => setRegion(e.target.value)} aria-label="Region">
          <option value="">All regions</option>
          {REGIONS.map((r) => <option key={r}>{r}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort by">
          {Object.entries(SORTS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </div>
      {input !== query && <p className="muted small">Waiting for you to stop typing...</p>}

      {error && <p className="error" role="alert">{error}</p>}
      {!data && loading && <p className="muted">Loading...</p>}

      {data && (
        <>
          <p className="muted" aria-live="polite">
            {data.total === 0 ? "No countries match." : `Showing ${from} to ${to} of ${data.total}`}
          </p>
          {data.items.length > 0 && (
            <table className={loading ? "loading" : ""}>
              <thead>
                <tr><th>Country</th><th>Code</th><th>Region</th><th>Capital</th><th className="num">Population</th><th className="num">Area (km2)</th></tr>
              </thead>
              <tbody>
                {data.items.map((c) => (
                  <tr key={c.code}>
                    <td>{c.name}</td><td>{c.code}</td><td>{c.region}</td><td>{c.capital}</td>
                    <td className="num">{number(c.population)}</td><td className="num">{number(c.area)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <nav className="pager" aria-label="Pagination">
            <button onClick={() => setPage(data.page - 1)} disabled={data.page <= 1}>Previous</button>
            {pageWindow(data.page, data.totalPages).map((p) => (
              <button key={p} className={p === data.page ? "current" : "plain"} onClick={() => setPage(p)} aria-current={p === data.page ? "page" : undefined}>
                {p}
              </button>
            ))}
            <button onClick={() => setPage(data.page + 1)} disabled={data.page >= data.totalPages}>Next</button>
          </nav>
        </>
      )}
    </main>
  );
}
