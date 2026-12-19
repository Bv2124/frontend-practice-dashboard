import { useState } from "react";

type Role = "viewer" | "editor";
interface FormState {
  name: string;
  email: string;
  role: Role;
}

const empty: FormState = { name: "", email: "", role: "viewer" };

export default function App() {
  const [form, setForm] = useState<FormState>(empty);
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  // TODO 1: type `e` as React.ChangeEvent<HTMLInputElement>.
  // Use e.target.name as the key: setForm((f) => ({ ...f, [name]: value })).
  function handleChange(e: any) {
    console.log("1. input changed:", e.target.name);
  }

  // TODO 2: type `e` as React.ChangeEvent<HTMLSelectElement> and store the new role.
  function handleRole(e: any) {
    console.log("2. role changed:", e.target.value);
  }

  // TODO 3: type `e` as React.KeyboardEvent<HTMLInputElement>. On "Escape" clear the name.
  function handleKeyDown(e: any) {
    console.log("3. key:", e.key);
  }

  // TODO 4: type `e` as React.FormEvent<HTMLFormElement>, call e.preventDefault(), save the form.
  function handleSubmit(e: any) {
    console.log("4. submit");
  }

  // TODO 5: type `e` as React.MouseEvent<HTMLButtonElement>, log e.shiftKey and reset the form.
  function handleReset(e: any) {
    console.log("5. reset, shift held:", e.shiftKey);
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
      {submitted && <pre>{JSON.stringify(submitted, null, 2)}</pre>}
    </form>
  );
}
