import { useState } from "react";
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

export default function App() {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("All");
  const [sort, setSort] = useState(null); // null | { key, dir: "asc" | "desc" }
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // TODO: derive the pipeline (do not store any of these in state):
  //   1. filtered = ROWS filtered by department AND (name or role includes the query, case-insensitive)
  //   2. sorted   = a COPY of filtered sorted by `sort` (numbers: a - b, strings: localeCompare; flip for "desc")
  //   3. totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  //   4. currentPage = Math.min(page, totalPages)
  //   5. pageRows = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize)
  const filtered = ROWS;
  const totalPages = 1;
  const currentPage = 1;
  const pageRows = ROWS.slice(0, pageSize);

  // TODO: header click cycles: no sort -> asc -> desc -> no sort (for the SAME column).
  // A different column starts at "asc". Remember to go back to page 1.
  function toggleSort(key) {}

  // TODO: the three handlers below must also reset the page to 1.
  function handleQuery(event) {
    setQuery(event.target.value);
  }
  function handleDepartment(event) {
    setDepartment(event.target.value);
  }
  function handlePageSize(event) {
    setPageSize(Number(event.target.value));
  }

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
            {COLUMNS.map((col) => (
              // TODO: aria-sort="ascending" | "descending" | "none" on the <th>, and an arrow in the button
              <th key={col.key} scope="col" className={col.numeric ? "num" : undefined}>
                <button type="button" className="th-button" onClick={() => toggleSort(col.key)}>
                  {col.label}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {/* TODO: when pageRows is empty render ONE row with colSpan={COLUMNS.length}: "No matching rows" */}
          {pageRows.map((row) => (
            <tr key={row.id}>
              <td>{row.name}</td>
              <td>{row.role}</td>
              <td>{row.department}</td>
              <td className="num">{row.salary}</td>
              <td>{row.joined}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pager">
        {/* TODO: show "Showing A-B of N" (or "Showing 0 of 0") */}
        <span className="muted">Showing {pageRows.length} of {filtered.length}</span>
        <span>Page {currentPage} of {totalPages}</span>
        <div className="row">
          {/* TODO: Previous / Next change the page and are disabled at the ends */}
          <button type="button" onClick={() => {}}>Previous</button>
          <button type="button" onClick={() => {}}>Next</button>
        </div>
      </div>
    </main>
  );
}
