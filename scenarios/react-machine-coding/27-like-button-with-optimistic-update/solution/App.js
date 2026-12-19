/**
 * WHAT:  A feed of posts with a like button that updates instantly (optimistic UI)
 *        and rolls back if the fake server fails.
 * WHY:   Optimistic updates test async thinking: snapshot, apply, reconcile, rollback,
 *        plus error handling and immutable list updates.
 * HOW:
 *   1. Take a snapshot of the post BEFORE changing anything.
 *   2. Apply the new liked/likes values at once and mark the post `pending`.
 *   3. await the API inside try / catch.
 *   4. success -> reconcile with the server's numbers; failure -> restore the snapshot + error.
 * EDGE CASES: server failure, overlapping clicks (button disabled), independent posts.
 */
import { useState } from "react";
import { INITIAL_POSTS, toggleLike, setShouldFail } from "./fakeApi";
import "./styles.css";

export default function App() {
  // Each post: { id, title, liked, likes } plus transient `pending` and `error`.
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [fail, setFail] = useState(false);

  // STEP 1: one tiny helper to change ONE post immutably. Functional update = latest list.
  function patch(id, changes) {
    setPosts((list) => list.map((p) => (p.id === id ? { ...p, ...changes } : p)));
  }

  async function handleToggle(id) {
    // STEP 2: snapshot. INTERVIEW TIP: roll back to a saved snapshot, never to
    // "the opposite of the current value". They differ when changes overlap.
    const before = posts.find((p) => p.id === id);
    const liked = !before.liked;

    // STEP 3: optimistic update. The user sees the result immediately.
    patch(id, {
      liked,
      likes: before.likes + (liked ? 1 : -1),
      pending: true,
      error: null,
    });

    try {
      // STEP 4a: success. Trust the server's numbers (someone else may have liked meanwhile).
      const saved = await toggleLike(id, liked);
      patch(id, { liked: saved.liked, likes: saved.likes, pending: false });
    } catch {
      // STEP 4b: failure. COMMON MISTAKE: leaving the optimistic value, so the UI lies.
      patch(id, {
        liked: before.liked,
        likes: before.likes,
        pending: false,
        error: "Could not update like. Try again.",
      });
    }
  }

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
            {/* aria-pressed exposes the toggle state; disabled stops overlapping requests. */}
            <button
              type="button"
              className={post.liked ? "like liked" : "like"}
              aria-pressed={post.liked}
              aria-busy={Boolean(post.pending)}
              disabled={Boolean(post.pending)}
              onClick={() => handleToggle(post.id)}
            >
              {post.liked ? "♥ Liked" : "♡ Like"} {post.likes}
            </button>
            {post.error && (
              <p role="alert" className="error">
                {post.error}
              </p>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
