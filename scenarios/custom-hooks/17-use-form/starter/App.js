import { useState } from "react";
import useForm from "./useForm";
import "./styles.css";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// A small helper component so the two forms look alike.
function Field({ label, name, type = "text", form }) {
  const { values, errors, touched, handleChange, handleBlur } = form;
  const showError = touched[name] && errors[name];
  return (
    <label className="field">
      {label}
      <input
        name={name}
        type={type}
        value={values[name]}
        onChange={handleChange}
        onBlur={handleBlur}
        aria-invalid={Boolean(showError)}
      />
      {showError && <span className="bad">{errors[name]}</span>}
    </label>
  );
}

// REUSE 1: a signup form with several fields and a checkbox.
function SignupForm({ onDone }) {
  const form = useForm({
    initialValues: { name: "", email: "", password: "", terms: false },
    validate: (v) => {
      const e = {};
      if (!v.name.trim()) e.name = "Name is required";
      if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = "Enter a valid email";
      if (v.password.length < 6) e.password = "At least 6 characters";
      if (!v.terms) e.terms = "You must accept the terms";
      return e;
    },
    onSubmit: async (values) => {
      await wait(800); // pretend to call a server
      onDone(values);
    },
  });

  return (
    <form className="card" onSubmit={form.handleSubmit} noValidate>
      <h2>Sign up</h2>
      <Field label="Name" name="name" form={form} />
      <Field label="Email" name="email" type="email" form={form} />
      <Field label="Password" name="password" type="password" form={form} />
      <label>
        <input
          type="checkbox"
          name="terms"
          checked={form.values.terms}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
        />{" "}
        I accept the terms
      </label>
      {form.touched.terms && form.errors.terms && <p className="bad">{form.errors.terms}</p>}
      <div className="row">
        <button type="submit" disabled={form.isSubmitting}>
          {form.isSubmitting ? "Submitting..." : "Submit"}
        </button>
        <button type="button" onClick={form.reset}>Reset</button>
      </div>
    </form>
  );
}

// REUSE 2: a one-field newsletter form. Same hook, different config.
function NewsletterForm({ onDone }) {
  const form = useForm({
    initialValues: { email: "" },
    validate: (v) => (/^\S+@\S+\.\S+$/.test(v.email) ? {} : { email: "Enter a valid email" }),
    onSubmit: async (values) => {
      await wait(400);
      onDone(values);
    },
  });

  return (
    <form className="card" onSubmit={form.handleSubmit} noValidate>
      <h2>Newsletter</h2>
      <Field label="Email" name="email" type="email" form={form} />
      <button type="submit" disabled={form.isSubmitting}>
        {form.isSubmitting ? "Subscribing..." : "Subscribe"}
      </button>
    </form>
  );
}

export default function App() {
  const [result, setResult] = useState(null);
  return (
    <main className="app">
      <SignupForm onDone={(v) => setResult({ form: "signup", ...v, password: "***" })} />
      <NewsletterForm onDone={(v) => setResult({ form: "newsletter", ...v })} />
      <section className="card">
        <h2>Last submitted values</h2>
        <pre className="muted">{result ? JSON.stringify(result, null, 2) : "Nothing submitted yet"}</pre>
      </section>
    </main>
  );
}
