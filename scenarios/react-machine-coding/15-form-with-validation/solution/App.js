/**
 * WHAT:  A sign-up form with live, accessible client-side validation.
 * WHY:   Forms are the most common real-world UI. Interviewers check controlled
 *        inputs, derived state, UX timing of errors, and accessibility.
 * HOW:
 *   1. One `values` object in state; one generic onChange using the input `name`.
 *   2. A pure `validate(values)` returns an errors object.
 *   3. Errors are DERIVED during render (not stored), so they are never stale.
 *   4. `touched` + `submitted` decide WHEN an error is visible.
 *   5. Labels, aria-invalid, aria-describedby and role="alert" for accessibility.
 * EDGE CASES: spaces-only name, email like "a@b", password without a digit, unticked terms.
 */
import { useState } from "react";
import "./styles.css";

const EMPTY = { name: "", email: "", password: "", terms: false };

// STEP 1: a pure validation function. Values in, errors out. Easy to unit test.
function validate(values) {
  const errors = {};
  const name = values.name.trim();
  if (!name) errors.name = "Name is required";
  else if (name.length < 2) errors.name = "Name must be at least 2 characters";

  if (!values.email.trim()) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter a valid email";

  if (values.password.length < 8) errors.password = "Password must be at least 8 characters";
  else if (!/\d/.test(values.password)) errors.password = "Password needs a number";

  if (!values.terms) errors.terms = "You must accept the terms";
  return errors;
}

// A small presentational piece so the markup is not repeated four times.
function ErrorText({ id, message }) {
  if (!message) return null;
  // role="alert" makes screen readers announce the message when it appears.
  return (
    <p id={id} className="error" role="alert">
      {message}
    </p>
  );
}

export default function App() {
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // STEP 2: derive errors from values on every render.
  // COMMON MISTAKE: keeping `errors` in useState. It goes stale the moment a value changes.
  const errors = validate(values);
  const isValid = Object.keys(errors).length === 0;

  // STEP 3: one change handler for every field.
  function handleChange(event) {
    const { name, type, value, checked } = event.target;
    // COMMON MISTAKE: a checkbox has `checked`, its `value` is just a label.
    setValues((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  }

  // STEP 4: remember which fields the user has already visited.
  function handleBlur(event) {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  // STEP 5: submit. Reveal every error at once, but only "succeed" when valid.
  function handleSubmit(event) {
    event.preventDefault(); // COMMON MISTAKE: forgetting this reloads the page.
    setSubmitted(true);
  }

  function startOver() {
    setValues(EMPTY);
    setTouched({});
    setSubmitted(false);
  }

  // INTERVIEW TIP: "Show errors after blur or submit, never before the user typed."
  function errorFor(field) {
    return touched[field] || submitted ? errors[field] : undefined;
  }

  if (submitted && isValid) {
    return (
      <main className="card">
        <p className="success">Welcome, {values.name.trim()}! Your account was created.</p>
        <button type="button" onClick={startOver}>Start over</button>
      </main>
    );
  }

  // Props shared by every input so aria wiring is not forgotten anywhere.
  function inputProps(field) {
    const message = errorFor(field);
    return {
      id: field,
      name: field,
      onChange: handleChange,
      onBlur: handleBlur,
      "aria-invalid": message ? "true" : "false",
      "aria-describedby": message ? `${field}-error` : undefined,
      className: message ? "invalid" : undefined,
    };
  }

  return (
    <main className="card">
      <h1>Create account</h1>
      {/* noValidate turns off the browser's own bubbles so ours are the only ones. */}
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input {...inputProps("name")} value={values.name} autoComplete="name" />
          <ErrorText id="name-error" message={errorFor("name")} />
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input {...inputProps("email")} type="email" value={values.email} autoComplete="email" />
          <ErrorText id="email-error" message={errorFor("email")} />
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input {...inputProps("password")} type="password" value={values.password} autoComplete="new-password" />
          <ErrorText id="password-error" message={errorFor("password")} />
        </div>

        <div className="field">
          <label htmlFor="terms">
            <input {...inputProps("terms")} type="checkbox" checked={values.terms} style={{ width: "auto" }} />{" "}
            I accept the terms
          </label>
          <ErrorText id="terms-error" message={errorFor("terms")} />
        </div>

        {/* COMMON MISTAKE: a <button> inside a form defaults to type="submit". Be explicit. */}
        <button type="submit" className="primary">Create account</button>
      </form>
    </main>
  );
}
