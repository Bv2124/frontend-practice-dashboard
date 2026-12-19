import { useState } from "react";
import { EMPLOYEES, PAGE_SIZES } from "./data";
import "./styles.css";

export default function App() {
  const [page, setPage] = useState(1); // 1 based
  const [pageSize, setPageSize] = useState(10);

  const total = EMPLOYEES.length;

  // TODO: derive totalPages from `total` and `pageSize` (Math.ceil, at least 1).
  const totalPages = 1;

  // TODO: derive the items of the current page with slice.
  // Hint: slice((page - 1) * pageSize, page * pageSize)
  const pageItems = EMPLOYEES;

  // TODO: derive the first and last item numbers for "Showing 11-20 of 47".
  // Hint: the last page can be partial, so use Math.min for the end.
  const start = 1;
  const end = total;

  // TODO: changing the page size must also go back to page 1.
  function changePageSize(event) {
    setPageSize(Number(event.target.value));
  }

  return (
    <main className="card">
      <h1>Employees</h1>

      <div className="size">
        <label>
          Page size{" "}
          <select value={pageSize} onChange={changePageSize}>
            {PAGE_SIZES.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </label>
      </div>

      <ul>
        {pageItems.map((person) => (
          <li key={person.id}>
            <span>{person.name}</span>
            <span className="muted">{person.department}</span>
          </li>
        ))}
      </ul>

      <nav className="pager" aria-label="Pagination">
        {/* TODO: Prev button (disabled on the first page) */}
        {/* TODO: one numbered button per page. Mark the current one with aria-current="page". */}
        {/* TODO: Next button (disabled on the last page) */}
        <button type="button" onClick={() => setPage(page + 1)}>
          Next
        </button>
        <span className="muted info">
          Showing {start}-{end} of {total}
        </span>
      </nav>
    </main>
  );
}
