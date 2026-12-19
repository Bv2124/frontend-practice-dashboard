/**
 * WHAT:  A demo component that uses three typed custom hooks.
 * WHY:   Shows what good hook types buy you: `tags` is string[], `search` is string,
 *        and `setTags` accepts a value or an updater, with no casts.
 * HOW:
 *   1. Destructure the tuples: names are yours, types come from the hook.
 *   2. Let TypeScript infer `T` from the initial value where it can.
 *   3. Pass the debounced value to anything expensive (an API call, a filter).
 * EDGE CASES: first render (nothing stored), clearing tags, typing fast (debounce resets).
 */
import { useState } from "react";
import { useDebounce, useLocalStorage, useToggle } from "./hooks";

export default function App() {
  // STEP 1: tuple destructuring. `open` is boolean, `toggle` is () => void.
  const [open, toggle] = useToggle();
  // STEP 2: <string[]> is explicit here because `[]` alone would be inferred as never[].
  // INTERVIEW TIP: say why the generic is needed here and not for useLocalStorage("n", 0).
  const [tags, setTags] = useLocalStorage<string[]>("ts12-tags", []);
  const [text, setText] = useState("");
  // STEP 3: T is inferred as string from `text`, so `search` is a string.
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
