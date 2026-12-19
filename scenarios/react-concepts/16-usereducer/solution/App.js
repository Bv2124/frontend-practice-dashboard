/**
 * WHAT:  A contact form whose whole state (values, status, error) lives in one
 *        useReducer with a pure, exported reducer.
 * WHY:   "useState vs useReducer" is a classic question. The answer is: use a reducer when
 *        several pieces of state change together or the transitions have rules.
 * HOW:
 *   1. State is { values, status, error }. Status is one of idle, submitting, success, error.
 *   2. The reducer turns events (change, submit, success, failure, reset) into the next state.
 *   3. The reducer is pure. The network call stays in the submit handler, which dispatches
 *      events as the call progresses.
 *   4. init (third argument of useReducer) builds the initial state lazily, and is reused for reset.
 *   5. Invalid transitions (submit while submitting) return the SAME state, so React skips the render.
 * EDGE CASES: double submit, failure keeps the typed values, unknown action types,
 *             typing after an error clears the old message.
 */
import { useReducer } from "react";
import { sendMessage } from "./fakeApi";
import "./styles.css";

const EMPTY_VALUES = { name: "", email: "", message: "" };

// STEP 1: lazy initial state. It runs once, and we reuse it for the "reset" action.
export function init(initialValues) {
  return { values: initialValues, status: "idle", error: null };
}

// STEP 2: the reducer. Analogy: a bank teller who follows fixed rules for every slip.
// It must be PURE: no fetch, no timers, no Math.random(), no mutation of `state`.
export function reducer(state, action) {
  switch (action.type) {
    case "change":
      // COMMON MISTAKE: state.values[action.field] = action.value; return state;
      // That mutates, keeps the same reference, and React would skip the render.
      return {
        values: { ...state.values, [action.field]: action.value },
        status: "idle", // typing again removes an old success or error message
        error: null,
      };

    case "submit":
      // Ignore an invalid transition. Returning the same object means no re-render.
      // INTERVIEW TIP: this is why events (submit) beat setters (setStatus): the reducer
      // can refuse impossible changes.
      if (state.status === "submitting") return state;
      return { ...state, status: "submitting", error: null };

    case "success":
      return { values: EMPTY_VALUES, status: "success", error: null };

    case "failure":
      // Keep the values so the user can fix the email and try again.
      return { ...state, status: "error", error: action.error };

    case "reset":
      return init(EMPTY_VALUES);

    default:
      // Fail loudly on a typo like "sumbit".
      throw new Error(`Unknown action type: ${action.type}`);
  }
}

export default function App() {
  // STEP 3: one hook replaces three useState calls.
  // dispatch is stable between renders, so passing it down is cheap.
  const [state, dispatch] = useReducer(reducer, EMPTY_VALUES, init);
  const { values, status, error } = state;
  const busy = status === "submitting";

  function handleChange(event) {
    dispatch({ type: "change", field: event.target.name, value: event.target.value });
  }

  // STEP 4: side effects live in the handler. It reports what happened with events.
  async function handleSubmit(event) {
    event.preventDefault();
    dispatch({ type: "submit" });
    try {
      await sendMessage(values);
      dispatch({ type: "success" });
    } catch (err) {
      dispatch({ type: "failure", error: err.message });
    }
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

// STEP 5: a reducer is a plain function, so we can check it without rendering anything.
// Open the console to see these run once when the module loads.
const start = init(EMPTY_VALUES);
const typed = reducer(start, { type: "change", field: "name", value: "Ada" });
const submitting = reducer(typed, { type: "submit" });
console.log("1. change keeps the original untouched:", start.values.name === "" && typed.values.name === "Ada");
console.log("2. submit sets status:", submitting.status === "submitting");
console.log("3. second submit is ignored (same object):", reducer(submitting, { type: "submit" }) === submitting);
console.log("4. failure keeps values:", reducer(submitting, { type: "failure", error: "x" }).values.name === "Ada");
console.log("5. success clears values:", reducer(submitting, { type: "success" }).values.name === "");
