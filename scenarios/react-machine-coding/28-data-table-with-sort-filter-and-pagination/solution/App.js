/**
 * WHAT:  An employee data table with search, department filter, column sorting,
 *        page size and pagination.
 * WHY:   The "boss level" of list UIs. Tests derived state, pipeline order, immutable
 *        sorting, edge cases (empty result, page past the end) and table accessibility.
 * HOW:
 *   1. State = only the controls: query, department, sort, page, pageSize.
 *   2. Pipeline every render: filter -> sort (a copy) -> slice the current page.
 *   3. Handlers that change filter/sort/page size also reset the page to 1.
 *   4. Header buttons + aria-sort expose sorting to keyboard and screen readers.
 * EDGE CASES: no results, page past the end, sort cycle back to "none", numeric vs text sort,
 *             equal values (stable sort keeps the original order).
 * COMPLEXITY: filter O(n), sort O(n log n), slice O(pageSize) per render. useMemo skips it
 *             when only an unrelated state changes.
 */
import { useMemo, useState } from "react";
import { ROWS, DEPARTMENT_OPTIONS } from "./data";
import "./styles.css";

const COLUMNS = [
  { key: "name", label: "Name" },
  { key: "role", label: "Role" },
  { key: "department", label: "Department" },
  { key: "salary", label: "Salary", numeric: true },
  { key: "joined", label: "Joined" },
];

const PAGE_SIZES = [5, 10, 20];

// STEP 1: a pure comparator factory. Numbers subtract, strings use localeCompare.
// COMMON MISTAKE: comparing salaries as strings ("100000" sorts before "48000").
function compareBy(key, dir) {
  const sign = dir === "asc" ? 1 : -1;
  return (a, b) => {
    const x = a[key];
    const y = b[key];
    const result = typeof x === "number" ? x - y : String(x).localeCompare(String(y));
    return result * sign;
  };
}

export default function App() {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("All");
  const [sort, setSort] = useState(null); // null | { key, dir: "asc" | "desc" }
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // STEP 2: the pipeline. ORDER MATTERS: filter, then sort, then paginate.
  // INTERVIEW TIP: "paginate last" - otherwise totals are wrong and sorting only
  // affects the rows you can already see.
  const sorted = useMemo(() => {
    const text = query.trim().toLowerCase();
    const filtered = ROWS.filter(
      (row) =>
        (department === "All" || row.department === department) &&
        (row.name.toLowerCase().includes(text) || row.role.toLowerCase().includes(text))
    );
    // COMMON MISTAKE: ROWS.sort(...) would reorder the source, so "no sort" could
    // never restore the original order. `filtered` is a fresh array: safe to sort.
    return sort ? filtered.sort(compareBy(sort.key, sort.dir)) : filtered;
  }, [query, department, sort]);

  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  // Safety net: even if some path forgets to reset `page`, never point past the end.
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * pageSize;
  const pageRows = sorted.slice(start, start + pageSize);

  // STEP 3: handlers. Changing a filter makes the old page number meaningless -> page 1.
  // (Doing it here is simpler and cheaper than a useEffect that watches the filters.)
  function handleQuery(event) {
    setQuery(event.target.value);
    setPage(1);
  }
  function handleDepartment(event) {
    setDepartment(event.target.value);
    setPage(1);
  }
  function handlePageSize(event) {
    setPageSize(Number(event.target.value));
    setPage(1);
  }

  // Cycle for the SAME column: none -> asc -> desc -> none. A new column starts at asc.
  function toggleSort(key) {
    setSort((current) => {
      if (!current || current.key !== key) return { key, dir: "asc" };
      if (current.dir === "asc") return { key, dir: "desc" };
      return null;
    });
    setPage(1);
  }

  function ariaSortFor(key) {
    if (!sort || sort.key !== key) return "none";
    return sort.dir === "asc" ? "ascending" : "descending";
  }

  const shownFrom = total === 0 ? 0 : start + 1;
  const shownTo = start + pageRows.length;

  return (
    <main className="card table-card">
      <h1>Employees</h1>

      <div className="controls">
        <div>
          <label htmlFor="q">Search name or role</label>
          <input id="q" type="search" value={query} onChange={handleQuery} />
        </div>
        <div>
          <label htmlFor="dept">Department</label>
          <select id="dept" value={department} onChange={handleDepartment}>
            <option value="All">All departments</option>
            {DEPARTMENT_OPTIONS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="size">Rows per page</label>
          <select id="size" value={pageSize} onChange={handlePageSize}>
            {PAGE_SIZES.map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
      </div>

      <table>
        <caption className="sr-only">Employee list</caption>
        <thead>
          <tr>
            {COLUMNS.map((col) => {
              const state = ariaSortFor(col.key);
              return (
                // STEP 4: aria-sort belongs on the <th>; the sortable control is a real button.
                <th
                  key={col.key}
                  scope="col"
                  aria-sort={state}
                  className={col.numeric ? "num" : undefined}
                >
                  <button type="button" className="th-button" onClick={() => toggleSort(col.key)}>
                    {col.label}
                    <span aria-hidden="true">
                      {state === "ascending" ? " ▲" : state === "descending" ? " ▼" : ""}
                    </span>
                  </button>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {pageRows.length === 0 ? (
            <tr>
              {/* colSpan makes the message span the whole table width. */}
              <td colSpan={COLUMNS.length} className="muted empty">No matching rows</td>
            </tr>
          ) : (
            pageRows.map((row) => (
              // row.id is stable even when the rows are sorted and filtered (never the index).
              <tr key={row.id}>
                <td>{row.name}</td>
                <td>{row.role}</td>
                <td>{row.department}</td>
                <td className="num">${row.salary.toLocaleString("en-US")}</td>
                <td>{row.joined}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <div className="pager">
        <span className="muted" aria-live="polite">
          {total === 0 ? "Showing 0 of 0" : `Showing ${shownFrom}-${shownTo} of ${total}`}
        </span>
        <span>Page {currentPage} of {totalPages}</span>
        <div className="row">
          <button
            type="button"
            aria-label="Previous page"
            disabled={currentPage === 1}
            onClick={() => setPage(currentPage - 1)}
          >
            Previous
          </button>
          <button
            type="button"
            aria-label="Next page"
            disabled={currentPage === totalPages}
            onClick={() => setPage(currentPage + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </main>
  );
}
