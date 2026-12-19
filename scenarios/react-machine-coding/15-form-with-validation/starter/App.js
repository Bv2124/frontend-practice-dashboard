import { useState } from "react";
import "./styles.css";

const EMPTY = { name: "", email: "", password: "", terms: false };

// TODO: implement validate(values). Return an object with one message per invalid field,
// for example { email: "Enter a valid email" }. Return {} when everything is valid.
// Rules are in the question. Hint: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ is a fine email check.
function validate(values) {
  return {};
}

export default function App() {
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // TODO: derive errors from values instead of storing them: const errors = validate(values);
  const errors = {};

  // TODO: update values for text inputs AND the checkbox (checkbox uses `checked`).
  // Hint: use event.target.name to pick the key: { ...values, [name]: newValue }
  function handleChange(event) {}

  // TODO: mark the field as touched when it loses focus.
  function handleBlur(event) {}

  // TODO: preventDefault, set submitted = true, and only succeed when there are no errors.
  function handleSubmit(event) {
    event.preventDefault();
  }

  // TODO: show an error only if the field is touched OR the form was submitted.
  function errorFor(field) {
    return undefined;
  }

  if (submitted && Object.keys(errors).length === 0) {
    return (
      <main className="card">
        <p className="success">Welcome, {values.name}! Your account was created.</p>
        <button type="button">Start over</button>
      </main>
    );
  }

  return (
    <main className="card">
      <h1>Create account</h1>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" value={values.name} onChange={handleChange} onBlur={handleBlur} />
          {errorFor("name") && <p className="error">{errorFor("name")}</p>}
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={values.email} onChange={handleChange} onBlur={handleBlur} />
          {/* TODO: show the email error here, and add aria-invalid to the input */}
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" value={values.password} onChange={handleChange} onBlur={handleBlur} />
          {/* TODO: show the password error here */}
        </div>

        <div className="field">
          <label>
            <input type="checkbox" name="terms" checked={values.terms} onChange={handleChange} onBlur={handleBlur} style={{ width: "auto" }} />{" "}
            I accept the terms
          </label>
          {/* TODO: show the terms error here */}
        </div>

        <button type="submit" className="primary">Create account</button>
      </form>
    </main>
  );
}
