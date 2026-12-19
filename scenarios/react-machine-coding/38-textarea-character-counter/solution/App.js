/**
 * WHAT:  A message box with a live "N / 140" counter, word count, warning and over-limit states.
 * WHY:   Tests controlled inputs and DERIVED state: every number on screen comes from
 *        the text itself. Also probes unicode awareness and accessibility judgement.
 * HOW:
 *   1. The only state is the text (and the list of posts).
 *   2. length, remaining, words and tone are calculated while rendering.
 *   3. It is a SOFT limit: typing past 140 is allowed, posting is blocked.
 *   4. aria-describedby, aria-invalid and a polite live region make it accessible.
 * EDGE CASES: emoji (2 UTF-16 units but 1 character), empty text, only spaces, pasting long text.
 */
import { useRef, useState } from "react";
import "./styles.css";

const LIMIT = 140;
const WARN_AT = 20; // start warning when this many characters (or fewer) are left

export default function App() {
  // STEP 1: the single source of truth. Analogy: the fuel tank. The gauge is just a reading.
  const [text, setText] = useState("");
  const [posts, setPosts] = useState([]); // [{ id, text }]
  const nextId = useRef(1); // stable ids for keys

  // STEP 2: derived values. COMMON MISTAKE: a `count` state updated in onChange.
  // INTERVIEW TIP: "😀".length is 2 (UTF-16 units). Array.from splits by code point, so it is 1.
  // For combined emoji use Intl.Segmenter with granularity "grapheme".
  const length = Array.from(text).length;
  const remaining = LIMIT - length;
  // "".split(/\s+/) returns [""], so filter(Boolean) stops an empty text counting as 1 word.
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const tone = remaining < 0 ? "over" : remaining <= WARN_AT ? "warn" : "ok";

  // STEP 3: validation lives in one place.
  const canPost = text.trim().length > 0 && remaining >= 0;

  function handlePost(event) {
    event.preventDefault();
    if (!canPost) return; // Enter inside a form can submit even when the button is disabled
    setPosts((list) => [{ id: nextId.current++, text: text.trim() }, ...list]); // new array, newest first
    setText(""); // controlled field: clearing state clears the box
  }

  // Only speak near the limit. COMMON MISTAKE: announcing on every keystroke is noise.
  let announcement = "";
  if (tone === "over") announcement = `${-remaining} characters over the limit`;
  else if (tone === "warn") announcement = `${remaining} characters left`;

  return (
    <main className="card">
      <h1>Share an update</h1>
      <form onSubmit={handlePost}>
        <label htmlFor="msg">Message</label>
        <textarea
          id="msg"
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-describedby="counter"
          aria-invalid={tone === "over"}
        />

        <div className="meta">
          <span id="counter" className={`counter ${tone}`}>
            {length} / {LIMIT}
            {tone === "over" && ` (${-remaining} over the limit)`}
          </span>
          <span className="words">
            {words} {words === 1 ? "word" : "words"}
          </span>
        </div>
        <span className="sr-only" aria-live="polite">
          {announcement}
        </span>

        <div className="row">
          <button type="submit" disabled={!canPost}>
            Post
          </button>
          <button type="button" onClick={() => setText("")}>
            Clear
          </button>
        </div>
      </form>

      <ul className="posts">
        {posts.map((p) => (
          // COMMON MISTAKE: key={index}. New posts are prepended, so every index would shift.
          <li key={p.id}>{p.text}</li>
        ))}
      </ul>
    </main>
  );
}
