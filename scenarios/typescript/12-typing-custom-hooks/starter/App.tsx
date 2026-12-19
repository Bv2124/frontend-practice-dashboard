import { useState } from "react";
import { useDebounce, useLocalStorage, useToggle } from "./hooks";

export default function App() {
  const [open, toggle] = useToggle();
  const [tags, setTags] = useLocalStorage<string[]>("ts12-tags", []);
  const [text, setText] = useState("");
  const search = useDebounce(text, 300);

  return (
    <div style={{ fontFamily: "system-ui", padding: 24, display: "grid", gap: 12, maxWidth: 360 }}>
      <h2>Typed hooks</h2>

      <section>
        <button onClick={toggle}>{open ? "Hide" : "Show"} details</button>
        {open && <p>Details are visible.</p>}
      </section>

      <section>
        <button onClick={() => setTags((t) => [...t, `tag${t.length + 1}`])}>Add tag</button>{" "}
        <button onClick={() => setTags([])}>Clear</button>
        <p>Saved tags: {tags.join(", ") || "none"}</p>
      </section>

      <section>
        <input placeholder="Type to search" value={text} onChange={(e) => setText(e.target.value)} />
        <p>Typing: {text}</p>
        <p>Debounced: {search}</p>
      </section>
    </div>
  );
}
