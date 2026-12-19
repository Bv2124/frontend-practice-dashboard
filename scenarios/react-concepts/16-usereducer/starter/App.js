import { useReducer } from "react";
import { sendMessage } from "./fakeApi";
import "./styles.css";

const EMPTY_VALUES = { name: "", email: "", message: "" };

// TODO: also return status "idle" and error null (the full initial state shape).
export function init(initialValues) {
  return { values: initialValues };
}

// A reducer is PURE: (state, action) => new state. No fetch, no timers, no mutation.
export function reducer(state, action) {
  switch (action.type) {
    // TODO: "change": copy values with the changed field, status "idle", error null.
    // TODO: "submit": if already "submitting" return the SAME state, otherwise status "submitting", error null.
    // TODO: "success": status "success", error null, values cleared (use EMPTY_VALUES).
    // TODO: "failure": status "error", error action.error, keep the values.
    // TODO: "reset": return init(EMPTY_VALUES).
    default:
      // TODO: throw an Error for unknown action types so typos fail loudly.
      return state;
  }
}

export default function App() {
  // TODO: replace the fixed object with useReducer(reducer, EMPTY_VALUES, init).
  const state = init(EMPTY_VALUES);
  const dispatch = () => {};
  const { values, status, error } = state;
  const busy = status === "submitting";

  function handleChange(event) {
    dispatch({ type: "change", field: event.target.name, value: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    // TODO: dispatch({ type: "submit" }), await sendMessage(values) inside try/catch,
    //       then dispatch "success" or { type: "failure", error: err.message }.
  }

  return (
    <div className="card">
      <h1>Contact us</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input name="name" value={values.name} onChange={handleChange} disabled={busy} required />
        </label>
        <label>
          Email
          <input name="email" type="email" value={values.email} onChange={handleChange} disabled={busy} required />
        </label>
        <label>
          Message
          <textarea name="message" rows={3} value={values.message} onChange={handleChange} disabled={busy} required />
        </label>

        <div className="actions">
          <button type="submit" disabled={busy}>
            {busy ? "Sending..." : "Send"}
          </button>
          <button type="button" onClick={() => dispatch({ type: "reset" })} disabled={busy}>
            Reset
          </button>
        </div>

        {status === "success" && <p className="ok">Message sent</p>}
        {status === "error" && <p className="err">{error}</p>}
        <p className="muted">Tip: an email containing "fail" makes the fake API fail.</p>
      </form>
    </div>
  );
}
