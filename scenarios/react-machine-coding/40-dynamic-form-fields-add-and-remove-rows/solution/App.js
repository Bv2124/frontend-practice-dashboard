/**
 * WHAT:  A form with rows that can be added and removed (name + email), validated on submit.
 * WHY:   Tests list state, stable keys, immutable updates, a generic change handler and
 *        pure validation. "key={index}" here is the classic bug interviewers look for.
 * HOW:
 *   1. rows = [{ id, name, email }] with ids from a ref counter.
 *   2. updateRow maps over rows and changes ONE row using a computed property name.
 *   3. addRow / removeRow respect MAX_ROWS and a minimum of one row.
 *   4. validate(rows) is a pure function returning errors keyed by row id.
 * EDGE CASES: whitespace-only names, removing a middle row, max rows, invalid email.
 */
import { useRef, useState } from "react";
import "./styles.css";

const MAX_ROWS = 5;
const EMAIL_PATTERN = /^\S+@\S+\.\S+$/; // intentionally simple: the server does the real check

// STEP 1: pure validation. No React, easy to unit test.
function validate(rows) {
  const errors = {};
  for (const row of rows) {
    const rowErrors = {};
    if (!row.name.trim()) rowErrors.name = "Name is required";
    if (!EMAIL_PATTERN.test(row.email.trim())) rowErrors.email = "Enter a valid email";
    if (rowErrors.name || rowErrors.email) errors[row.id] = rowErrors;
  }
  return errors;
}

export default function App() {
  // STEP 2: state. Analogy: clipboard lines with sticker numbers (ids), not line positions.
  const nextId = useRef(2);
  const [rows, setRows] = useState([{ id: 1, name: "", email: "" }]);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  // STEP 3: immutable updates.
  function addRow() {
    if (rows.length >= MAX_ROWS) return;
    setRows((list) => [...list, { id: nextId.current++, name: "", email: "" }]);
  }

  function removeRow(id) {
    if (rows.length <= 1) return;
    setRows((list) => list.filter((r) => r.id !== id));
    // Drop that row's old errors so they do not linger.
    setErrors((e) => {
      const { [id]: removed, ...rest } = e;
      return rest;
    });
  }

  // One handler for every field: the input's `name` attribute is the field name.
  // COMMON MISTAKE: rows[i].name = value; setRows(rows). Same reference, no re-render.
  function updateRow(id, field, value) {
    setRows((list) => list.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  }

  // STEP 4: submit.
  function handleSubmit(event) {
    event.preventDefault();
    const found = validate(rows);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      setResult(rows.map(({ name, email }) => ({ name: name.trim(), email: email.trim() })));
    } else {
      setResult(null);
    }
  }

  return (
    <main className="card">
      <h1>Invite teammates</h1>
      {/* noValidate: we show our own accessible messages instead of browser bubbles */}
      <form onSubmit={handleSubmit} noValidate>
        <div className="rows">
          {rows.map((row, index) => {
            const rowErrors = errors[row.id] ?? {};
            return (
              // INTERVIEW TIP: key = id. With key={index}, removing row 1 would hand its
              // DOM node (and cursor/typed text) to the next row. Try it and see.
              <div className="row" key={row.id}>
                <div className="field">
                  <label htmlFor={`name-${row.id}`}>Name {index + 1}</label>
                  <input
                    id={`name-${row.id}`}
                    name="name"
                    value={row.name}
                    onChange={(e) => updateRow(row.id, e.target.name, e.target.value)}
                    aria-invalid={Boolean(rowErrors.name)}
                    aria-describedby={rowErrors.name ? `name-err-${row.id}` : undefined}
                  />
                  {rowErrors.name && (
                    <p className="error" id={`name-err-${row.id}`}>
                      {rowErrors.name}
                    </p>
                  )}
                </div>
                <div className="field">
                  <label htmlFor={`email-${row.id}`}>Email {index + 1}</label>
                  <input
                    id={`email-${row.id}`}
                    name="email"
                    type="email"
                    value={row.email}
                    onChange={(e) => updateRow(row.id, e.target.name, e.target.value)}
                    aria-invalid={Boolean(rowErrors.email)}
                    aria-describedby={rowErrors.email ? `email-err-${row.id}` : undefined}
                  />
                  {rowErrors.email && (
                    <p className="error" id={`email-err-${row.id}`}>
                      {rowErrors.email}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  className="remove"
                  onClick={() => removeRow(row.id)}
                  disabled={rows.length === 1}
                  aria-label={`Remove row ${index + 1}`}
                >
                  Remove
                </button>
              </div>
            );
          })}
        </div>

        <div className="actions">
          <button type="button" onClick={addRow} disabled={rows.length >= MAX_ROWS}>
            Add teammate
          </button>
          <button type="submit">Submit</button>
          {rows.length >= MAX_ROWS && <span className="limit">Maximum reached</span>}
        </div>
      </form>

      {result && <pre>{JSON.stringify(result, null, 2)}</pre>}
    </main>
  );
}
