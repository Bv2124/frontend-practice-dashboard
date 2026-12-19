import { useRef, useState } from "react";
import "./styles.css";

// Demo only: counts renders by mutating a ref while rendering.
function useRenderCount() {
  const renders = useRef(0);
  renders.current += 1;
  return renders.current;
}

export default function App() {
  // Controlled field: React state is the source of truth.
  const [name, setName] = useState("");
  // Uncontrolled field: the DOM holds the value, we read it through a ref.
  const emailRef = useRef(null);
  const [submitted, setSubmitted] = useState(null);
  const renders = useRenderCount();
  console.log("1. form render #" + renders);

  // TODO 1: implement handleSubmit.
  //  - event.preventDefault()
  //  - name: from state, email: from emailRef.current.value
  //  - city: from new FormData(event.currentTarget).get("city")
  //  - setSubmitted({ name, email, city })
  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(null);
  }

  // TODO 2: implement handleReset. Controlled: clear the state.
  // Uncontrolled: reset the form element (event.currentTarget.reset()) and clear `submitted`.
  function handleReset(event) {
    event.preventDefault();
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h1>Sign up</h1>
      <p>
        Hello, <strong>{name || "stranger"}</strong>! Renders <span className="badge">{renders}</span>
      </p>

      <label>
        Name (controlled){" "}
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      {/* TODO 3: show an error "At least 3 characters" while name.length is 1 or 2. */}

      <div className="row">
        <label>
          Email (uncontrolled){" "}
          <input type="email" defaultValue="" ref={emailRef} />
        </label>
      </div>

      <div className="row">
        <label>
          City (FormData){" "}
          <input name="city" defaultValue="" />
        </label>
      </div>

      <div className="row">
        <button type="submit">Submit</button>
        <button type="button" onClick={handleReset}>
          Reset
        </button>
      </div>

      {submitted && (
        <div className="box good">
          <strong>Submitted</strong>
          <pre>{JSON.stringify(submitted, null, 2)}</pre>
        </div>
      )}
    </form>
  );
}
