import { useRef, useState } from "react";
import "./styles.css";

const MAX_ROWS = 5;

// TODO: implement validate(rows) as a PURE function.
// Return an object keyed by row id: { [id]: { name?: string, email?: string } }.
// Rules: name required (trim), email must match /^\S+@\S+\.\S+$/ ("Name is required", "Enter a valid email").
function validate(rows) {
  return {};
}

export default function App() {
  const nextId = useRef(2);
  const [rows, setRows] = useState([{ id: 1, name: "", email: "" }]);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  // TODO: addRow: append { id: nextId.current++, name: "", email: "" } unless rows.length === MAX_ROWS.
  function addRow() {}

  // TODO: removeRow(id): filter by id (never remove the last row).
  function removeRow(id) {}

  // TODO: updateRow(id, field, value): map over rows and update ONLY the matching row (spread + [field]: value).
  function updateRow(id, field, value) {}

  function handleSubmit(event) {
    event.preventDefault();
    // TODO: run validate(rows) and store errors. If there are none, store the trimmed rows in `result`.
  }

  return (
    <main className="card">
      <h1>Invite teammates</h1>
      <form onSubmit={handleSubmit} noValidate>
        <div className="rows">
          {/* TODO: key must be the row id, NOT the index */}
          {rows.map((row, index) => (
            <div className="row" key={index}>
              <div className="field">
                <label htmlFor={`name-${row.id}`}>Name {index + 1}</label>
                <input
                  id={`name-${row.id}`}
                  name="name"
                  value={row.name}
                  onChange={(e) => updateRow(row.id, e.target.name, e.target.value)}
                />
                {/* TODO: aria-invalid / aria-describedby and the error text from errors[row.id]?.name */}
              </div>
              <div className="field">
                <label htmlFor={`email-${row.id}`}>Email {index + 1}</label>
                <input
                  id={`email-${row.id}`}
                  name="email"
                  type="email"
                  value={row.email}
                  onChange={(e) => updateRow(row.id, e.target.name, e.target.value)}
                />
              </div>
              {/* TODO: disable when only one row is left */}
              <button type="button" className="remove" onClick={() => removeRow(row.id)}>
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="actions">
          {/* TODO: disable at MAX_ROWS and show "Maximum reached" */}
          <button type="button" onClick={addRow}>
            Add teammate
          </button>
          <button type="submit">Submit</button>
        </div>
      </form>

      {result && <pre>{JSON.stringify(result, null, 2)}</pre>}
    </main>
  );
}
