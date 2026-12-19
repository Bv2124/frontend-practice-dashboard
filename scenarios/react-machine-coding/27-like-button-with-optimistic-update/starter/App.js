import { useState } from "react";
import { INITIAL_POSTS, toggleLike, setShouldFail } from "./fakeApi";
import "./styles.css";

export default function App() {
  // Each post: { id, title, liked, likes }. We add `pending` and `error` while working.
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [fail, setFail] = useState(false);

  // Small helper: change fields of ONE post immutably.
  function patch(id, changes) {
    setPosts((list) => list.map((p) => (p.id === id ? { ...p, ...changes } : p)));
  }

  // TODO: optimistic like.
  // 1. const before = posts.find(...)  (a snapshot to roll back to)
  // 2. patch(id, { liked: !before.liked, likes: before.likes + (before.liked ? -1 : 1), pending: true, error: null })
  // 3. try { const saved = await toggleLike(id, !before.liked); patch(... server values, pending false) }
  //    catch { patch(id, { liked: before.liked, likes: before.likes, pending: false, error: "Could not update like. Try again." }) }
  async function handleToggle(id) {}

  function handleFailChange(event) {
    setFail(event.target.checked);
    setShouldFail(event.target.checked);
  }

  return (
    <main className="card">
      <h1>Feed</h1>

      <label className="check">
        <input type="checkbox" checked={fail} onChange={handleFailChange} style={{ width: "auto" }} />{" "}
        Simulate server error
      </label>

      <ul className="plain">
        {posts.map((post) => (
          <li key={post.id} className="post">
            <span>{post.title}</span>
            {/* TODO: label "♡ Like N" / "♥ Liked N", aria-pressed={post.liked}, disabled + aria-busy while pending */}
            <button type="button" onClick={() => handleToggle(post.id)}>
              ♡ Like {post.likes}
            </button>
            {/* TODO: show post.error in a <p role="alert" className="error"> */}
          </li>
        ))}
      </ul>
    </main>
  );
}
