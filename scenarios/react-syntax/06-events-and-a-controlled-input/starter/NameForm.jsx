import { useState } from "react";

export default function NameForm() {
  // TODO 1: add state. const [name, setName] = useState("");  and  const [saved, setSaved] = useState("");
  const name = "";
  const saved = "";

  function handleSubmit() {
    // TODO 3: the handler receives an event. Take it as a parameter: handleSubmit(event)
    //         Call event.preventDefault() FIRST (stops the page reload), then setSaved(name) and setName("").
  }

  return (
    <div>
      <p>Hello, {name || "stranger"}!</p>
      {/* TODO 4: put onSubmit={handleSubmit} on the <form>. (A function, not a call: no parentheses.) */}
      <form>
        <label htmlFor="name">Name</label>
        {/* TODO 2: make the input controlled: value={name} and onChange={(event) => setName(event.target.value)} */}
        <input id="name" />
        <button type="submit">Save</button>
      </form>
      {saved && <p>Saved: {saved}</p>}
    </div>
  );
}
