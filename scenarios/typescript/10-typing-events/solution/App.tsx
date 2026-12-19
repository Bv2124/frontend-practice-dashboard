/**
 * WHAT:  A small sign-up form where every event handler has the correct React event type.
 * WHY:   "How do you type an onChange / onSubmit?" is one of the most common TypeScript +
 *        React questions. It shows you know the element generic and `e.currentTarget`.
 * HOW:
 *   1. Pick the event type for the kind of event: Change, Form, Mouse, Keyboard.
 *   2. Pass the ELEMENT type as the generic: HTMLInputElement, HTMLSelectElement, ...
 *   3. Annotate extracted handlers; let inline arrows infer their event type.
 *   4. Keep the state typed too, so a computed key cannot corrupt it.
 * EDGE CASES: Escape key, shift-click on reset, submit must not reload the page.
 */
import { useState } from "react";
import type { ChangeEvent, FormEvent, KeyboardEvent, MouseEvent } from "react";

type Role = "viewer" | "editor";
interface FormState {
  name: string;
  email: string;
  role: Role;
}

const empty: FormState = { name: "", email: "", role: "viewer" };

// A small guard, because <option> values are plain strings at runtime.
function isRole(value: string): value is Role {
  return value === "viewer" || value === "editor";
}

export default function App() {
  const [form, setForm] = useState<FormState>(empty);
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  // STEP 1: ChangeEvent<HTMLInputElement>. `e.target.name` and `.value` are both strings.
  // Analogy: the delivery note comes from an INPUT shop, so it has a `value`.
  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    console.log("1. input changed:", name);
    // COMMON MISTAKE: spreading a computed key without typing the state loses safety.
    // Here the object is checked against FormState, and `name` comes from a controlled field.
    setForm((f) => ({ ...f, [name]: value }));
  }

  // STEP 2: a select is HTMLSelectElement. Narrow the string to our union with a guard.
  function handleRole(e: ChangeEvent<HTMLSelectElement>) {
    const { value } = e.target;
    console.log("2. role changed:", value);
    if (isRole(value)) {
      setForm((f) => ({ ...f, role: value }));
    }
  }

  // STEP 3: KeyboardEvent<HTMLInputElement>. `e.key` is a string like "Escape".
  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    console.log("3. key:", e.key);
    if (e.key === "Escape") {
      setForm((f) => ({ ...f, name: "" }));
    }
  }

  // STEP 4: FormEvent<HTMLFormElement>. preventDefault stops the full page reload.
  // INTERVIEW TIP: say "the generic is the element the handler is attached to".
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("4. submit", form);
    setSubmitted(form);
  }

  // STEP 5: MouseEvent<HTMLButtonElement> gives modifier keys such as shiftKey.
  function handleReset(e: MouseEvent<HTMLButtonElement>) {
    console.log("5. reset, shift held:", e.shiftKey);
    setForm(empty);
    setSubmitted(null);
  }

  return (
    <form onSubmit={handleSubmit} style={{ fontFamily: "system-ui", padding: 24, display: "grid", gap: 8, maxWidth: 320 }}>
      <h2>Sign up</h2>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} onKeyDown={handleKeyDown} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <select value={form.role} onChange={handleRole}>
        <option value="viewer">viewer</option>
        <option value="editor">editor</option>
      </select>
      <div>
        <button type="submit">Submit</button>{" "}
        <button type="button" onClick={handleReset}>
          Reset
        </button>
      </div>
      {/* STEP 6: an inline arrow needs NO annotation. TypeScript infers `e` from the prop. */}
      <button type="button" onClick={(e) => console.log("6. inferred button:", e.currentTarget.tagName)}>
        Log inferred type
      </button>
      {submitted && <pre>{JSON.stringify(submitted, null, 2)}</pre>}
    </form>
  );
}
