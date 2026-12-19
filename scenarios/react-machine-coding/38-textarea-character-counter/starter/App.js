import { useState } from "react";
import "./styles.css";

const LIMIT = 140;
const WARN_AT = 20; // start warning when this many characters (or fewer) are left

export default function App() {
  const [text, setText] = useState("");
  const [posts, setPosts] = useState([]);

  // TODO: derive these from `text` (no new state):
  //   length    -> number of characters as the user sees them. Hint: Array.from(text).length (emoji = 1)
  //   remaining -> LIMIT - length
  //   words     -> text.trim().split(/\s+/).filter(Boolean).length
  //   tone      -> "ok" | "warn" | "over" based on remaining and WARN_AT
  const length = text.length;
  const remaining = LIMIT - length;
  const words = 0;
  const tone = "ok";

  // TODO: canPost is false when the trimmed text is empty OR remaining < 0.
  const canPost = true;

  function handlePost(event) {
    event.preventDefault();
    // TODO: if !canPost return; add text.trim() to posts (new array, newest first); clear the textarea.
  }

  return (
    <main className="card">
      <h1>Share an update</h1>
      <form onSubmit={handlePost}>
        <label htmlFor="msg">Message</label>
        {/* TODO: add aria-describedby="counter" and aria-invalid when over the limit */}
        <textarea id="msg" value={text} onChange={(e) => setText(e.target.value)} />

        <div className="meta">
          {/* TODO: class should include the tone, show "X over the limit" when negative */}
          <span id="counter" className="counter">
            {length} / {LIMIT}
          </span>
          <span className="words">{words} words</span>
        </div>
        {/* TODO: polite live region: "N characters left" only when remaining <= WARN_AT */}

        <div className="row">
          <button type="submit" disabled={!canPost}>Post</button>
          <button type="button" onClick={() => setText("")}>Clear</button>
        </div>
      </form>

      <ul className="posts">
        {posts.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
    </main>
  );
}
