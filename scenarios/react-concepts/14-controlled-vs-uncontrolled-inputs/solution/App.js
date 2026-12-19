/**
 * WHAT:  One form that mixes a controlled input and two uncontrolled inputs.
 * WHY:   "Controlled vs uncontrolled" tests whether you know who owns the value
 *        (React state or the DOM) and the trade-offs (renders, validation).
 * HOW:
 *   1. Name: value + onChange -> state, so we can show a live greeting and error.
 *   2. Email: defaultValue + ref -> read on submit.
 *   3. City: name attribute -> read with FormData on submit.
 *   4. A render counter shows that only the controlled input re-renders per keystroke.
 * EDGE CASES: initialise state with "" (not undefined), reset uncontrolled
 *             inputs with form.reset().
 */
import { useRef, useState } from "react";
import "./styles.css";

// Demo only: counts renders by mutating a ref while rendering.
function useRenderCount() {
  const renders = useRef(0);
  renders.current += 1;
  return renders.current;
}

export default function App() {
  // STEP 1: controlled. Every keystroke -> setName -> re-render.
  // COMMON MISTAKE: useState() with no initial value. The input would start
  // uncontrolled (value undefined) and flip to controlled on the first keystroke.
  const [name, setName] = useState("");
  // STEP 2: uncontrolled. The DOM keeps the text, React only looks when asked.
  const emailRef = useRef(null);
  const [submitted, setSubmitted] = useState(null);
  const renders = useRenderCount();
  console.log("1. form render #" + renders);

  // STEP 3: read all three sources on submit.
  function handleSubmit(event) {
    event.preventDefault(); // COMMON MISTAKE: forgetting this reloads the page
    const formData = new FormData(event.currentTarget);
    setSubmitted({
      name, // from state (controlled)
      email: emailRef.current.value, // from the DOM via ref (uncontrolled)
      city: formData.get("city"), // from the DOM via FormData (uncontrolled)
    });
  }

  // STEP 4: reset. Controlled: change the state. Uncontrolled: ask the form to reset.
  function handleReset(event) {
    setName("");
    event.currentTarget.form.reset();
    setSubmitted(null);
  }

  // Validation is trivial for controlled inputs because the value is in state.
  // INTERVIEW TIP: "I need live validation or formatting, so I chose controlled".
  const tooShort = name.length > 0 && name.length < 3;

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
      {tooShort && <p className="err">At least 3 characters</p>}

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
      {/* Analogy: controlled = a receptionist writing down every letter you say;
          uncontrolled = you fill a paper form and hand it in at the end. */}
    </form>
  );
}
