import { useState } from "react";

/**
 * WHAT:  A greeting form: a controlled text input, a live preview and a Save button.
 * WHY:   Controlled inputs and onSubmit are in almost every React interview, and
 *        they are the base of every form library.
 * HOW:
 *   1. Keep the typed text in state (name) and the saved text in state (saved).
 *   2. Give the input value={name} and onChange that updates the state.
 *   3. Put the button in a <form onSubmit>.
 *   4. In the handler: preventDefault, save, clear.
 * EDGE CASES: an empty name greets "stranger"; nothing is shown as saved until a submit.
 */
export default function NameForm() {
  // STEP 1: state is the single source of truth for what the input shows.
  const [name, setName] = useState("");
  const [saved, setSaved] = useState("");

  // STEP 3: the submit handler.
  function handleSubmit(event) {
    // COMMON MISTAKE: forgetting this line. The browser reloads the page and state is lost.
    event.preventDefault();
    setSaved(name);
    setName("");
  }

  return (
    <div>
      <p>Hello, {name || "stranger"}!</p>
      {/* INTERVIEW TIP: onSubmit on the form (not onClick on the button) makes Enter work too. */}
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        {/* STEP 2: controlled = value + onChange together. */}
        <input id="name" value={name} onChange={(event) => setName(event.target.value)} />
        <button type="submit">Save</button>
      </form>
      {saved && <p>Saved: {saved}</p>}
    </div>
  );
}
