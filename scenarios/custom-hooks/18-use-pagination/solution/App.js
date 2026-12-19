import { useState } from "react";
import usePagination, { DOTS } from "./usePagination";
import "./styles.css";

// Presentational: the buttons. It only needs what the hook returns.
function Pager({ pagination }) {
  const { page, totalPages, pageNumbers, hasPrev, hasNext, setPage, next, prev, first, last } = pagination;
  return (
    <nav className="row" aria-label="Pagination">
      <button onClick={first} disabled={!hasPrev}>First</button>
      <button onClick={prev} disabled={!hasPrev}>Prev</button>
      {pageNumbers.map((item, index) =>
        item === DOTS ? (
          <span key={`dots-${index}`} className="muted">...</span>
        ) : (
          <button
            key={item}
            onClick={() => setPage(item)}
            aria-current={item === page ? "page" : undefined}
            disabled={item === page}
          >
            {item}
          </button>
        )
      )}
      <button onClick={next} disabled={!hasNext}>Next</button>
      <button onClick={last} disabled={!hasNext}>Last</button>
      <span className="muted">Page {page} of {totalPages}</span>
    </nav>
  );
}

const USERS = Array.from({ length: 23 }, (_, i) => ({ id: i + 1, name: `User ${i + 1}` }));
const PRODUCTS = Array.from({ length: 95 }, (_, i) => ({ id: i + 1, name: `Product ${i + 1}` }));

// REUSE 1: users, 5 per page.
function UserList() {
  const pagination = usePagination({ totalItems: USERS.length, pageSize: 5 });
  const visible = USERS.slice(pagination.startIndex, pagination.endIndex);
  return (
    <section className="card">
      <h2>Users ({USERS.length})</h2>
      <ul>
        {visible.map((u) => (
          <li key={u.id}>{u.name}</li>
        ))}
      </ul>
      <Pager pagination={pagination} />
    </section>
  );
}

// REUSE 2: products, with a changeable page size and a search filter.
// Changing the filter or page size shrinks the list, which tests the clamping.
function ProductList() {
  const [pageSize, setPageSize] = useState(10);
  const [query, setQuery] = useState("");
  const filtered = PRODUCTS.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));

  const pagination = usePagination({ totalItems: filtered.length, pageSize, siblingCount: 1 });
  const visible = filtered.slice(pagination.startIndex, pagination.endIndex);

  return (
    <section className="card">
      <h2>Products ({filtered.length})</h2>
      <div className="row">
        <input placeholder="Filter..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <label>
          Per page:{" "}
          <select value={pageSize} onChange={(e) => setPageSize(Number(e.target.value))}>
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={25}>25</option>
          </select>
        </label>
      </div>
      <ul>
        {visible.map((p) => (
          <li key={p.id}>{p.name}</li>
        ))}
        {visible.length === 0 && <li className="muted">No products match.</li>}
      </ul>
      <Pager pagination={pagination} />
    </section>
  );
}

export default function App() {
  return (
    <main className="app">
      <UserList />
      <ProductList />
    </main>
  );
}
