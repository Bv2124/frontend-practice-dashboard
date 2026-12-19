/**
 * WHAT:  A list that shows 5, 10 or 20 items per page, with Prev / Next and page numbers.
 * WHY:   Pagination is everywhere. Interviewers check slice arithmetic, off by one errors,
 *        the partial last page, and keeping state minimal (derive the rest).
 * HOW:
 *   1. State is only `page` (1 based) and `pageSize`.
 *   2. totalPages, start, end and the visible slice are computed during render.
 *   3. Changing the page size resets the page to 1.
 *   4. Buttons are disabled at the ends; the current page has aria-current="page".
 * EDGE CASES: partial last page, 0 items, page size change, double clicking Next.
 * COMPLEXITY: slice is O(pageSize) per render.
 */
import { useState } from "react";
import { EMPLOYEES, PAGE_SIZES } from "./data";
import "./styles.css";

export default function App() {
  // STEP 1: state. Everything else is derived from these two numbers.
  const [page, setPage] = useState(1); // 1 based, like the numbers users see
  const [pageSize, setPageSize] = useState(10);

  const total = EMPLOYEES.length;

  // STEP 2: derived values.
  // Analogy: a book. The page number is a bookmark; the page size is lines per page.
  const totalPages = Math.max(1, Math.ceil(total / pageSize)); // never 0 pages
  const startIndex = (page - 1) * pageSize; // 0 based index into the array
  const pageItems = EMPLOYEES.slice(startIndex, startIndex + pageSize);
  const start = total === 0 ? 0 : startIndex + 1; // 1 based for humans
  const end = Math.min(startIndex + pageSize, total); // the last page may be partial
  // COMMON MISTAKE: end = page * pageSize. On the last page that says "41-50 of 47".

  // STEP 3: handlers.
  // COMMON MISTAKE: only calling setPageSize. On page 5 with size 20 you would land on a
  // page that does not exist. Reset in the SAME handler so there is no bad render.
  function changePageSize(event) {
    setPageSize(Number(event.target.value));
    setPage(1);
  }

  // Functional updates + limits, so fast double clicks never go past the ends.
  const goPrev = () => setPage((p) => Math.max(1, p - 1));
  const goNext = () => setPage((p) => Math.min(totalPages, p + 1));

  // Page numbers: [1, 2, ..., totalPages]
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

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
        {/* Use the item id as the key: the rows change completely between pages. */}
        {pageItems.map((person) => (
          <li key={person.id}>
            <span>{person.name}</span>
            <span className="muted">{person.department}</span>
          </li>
        ))}
      </ul>

      {/* STEP 4: controls. A <nav> with a label is a landmark for screen readers. */}
      <nav className="pager" aria-label="Pagination">
        <button type="button" onClick={goPrev} disabled={page === 1}>
          Prev
        </button>

        {pageNumbers.map((number) => (
          <button
            key={number}
            type="button"
            aria-current={number === page ? "page" : undefined}
            aria-label={`Page ${number}`}
            onClick={() => setPage(number)}
          >
            {number}
          </button>
        ))}

        <button type="button" onClick={goNext} disabled={page === totalPages}>
          Next
        </button>

        <span className="muted info" aria-live="polite">
          Showing {start}-{end} of {total}
        </span>
      </nav>
      {/* INTERVIEW TIP: with 500 pages I would render a window of numbers with ellipses,
          and with a huge dataset I would paginate on the server instead. */}
    </main>
  );
}
