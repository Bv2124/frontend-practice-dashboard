/**
 * WHAT:  A feed that loads the next page automatically when the user reaches the bottom.
 * WHY:   Tests IntersectionObserver, refs, effect cleanup, race protection and how you
 *        deal with loading, end of data and errors in an "endless" list.
 * HOW:
 *   1. A sentinel element sits after the last post.
 *   2. An observer (created in an effect) bumps `page` when the sentinel becomes visible.
 *   3. A second effect fetches `page` and APPENDS the posts.
 *   4. Guards (loading, hasMore, error) prevent duplicate requests and endless loops.
 * EDGE CASES: first page too short to fill the box, fast scrolling, end of data, error,
 *             StrictMode double effects, unmount (observer disconnect).
 */
import { useEffect, useRef, useState } from "react";
import { apiConfig, fetchPosts } from "./fakeApi";
import "./styles.css";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [total, setTotal] = useState(0);
  const [reloadKey, setReloadKey] = useState(0);
  const [mode, setMode] = useState(apiConfig.mode);

  // STEP 1: refs to real DOM nodes. A ref does not cause re-renders.
  const listRef = useRef(null); // scrolling container = the observer's root
  const sentinelRef = useRef(null); // empty element after the last post

  // STEP 2: fetch the current page and append it.
  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");

    fetchPosts(page)
      .then((data) => {
        if (ignore) return;
        // COMMON MISTAKE: setPosts(data.items). That REPLACES the list instead of appending.
        setPosts((prev) => [...prev, ...data.items]);
        setHasMore(data.hasMore);
        setTotal(data.total);
        setLoading(false);
      })
      .catch((err) => {
        if (ignore) return;
        setError(err.message);
        setLoading(false);
      });

    // StrictMode runs this effect twice in development. The first run is ignored by this
    // flag, so the page is appended exactly once.
    return () => {
      ignore = true;
    };
  }, [page, reloadKey]);

  // STEP 3: watch the sentinel.
  // Analogy: a guard at the door taps you on the shoulder when someone arrives, so you do
  // not have to check the clock on every scroll event.
  useEffect(() => {
    const sentinel = sentinelRef.current;
    // Nothing to watch: we are busy, finished or failed. Not observing = not loading.
    if (!sentinel || loading || !hasMore || error) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setPage((p) => p + 1);
        }
      },
      { root: listRef.current } // the list scrolls inside its own box
    );
    observer.observe(sentinel);

    // COMMON MISTAKE: no disconnect. Old observers keep firing and load pages twice.
    // INTERVIEW TIP: a fresh observer reports the current state right away, so if the
    // first page does not fill the box, the next page loads without any scrolling.
    return () => observer.disconnect();
  }, [loading, hasMore, error]);

  function changeMode(event) {
    apiConfig.mode = event.target.value;
    setMode(event.target.value);
  }

  return (
    <main className="card">
      <h1>Infinite feed</h1>

      <div className="sim">
        <label>
          Simulate:{" "}
          <select value={mode} onChange={changeMode}>
            <option value="ok">OK</option>
            <option value="error">Error</option>
          </select>
        </label>
      </div>

      <p className="muted">
        Loaded {posts.length} of {total}
      </p>

      <ul className="feed" ref={listRef}>
        {posts.map((post) => (
          <li key={post.id}>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
          </li>
        ))}
        {/* The sentinel is invisible and must stay LAST in the list. */}
        <li className="sentinel" ref={sentinelRef} aria-hidden="true" />
      </ul>

      {/* STEP 4: status line under the list. */}
      {loading && (
        <p className="status" role="status">
          Loading more...
        </p>
      )}
      {error && (
        <div className="status error" role="alert">
          <p>{error}</p>
          {/* Retry re-runs the fetch effect for the SAME page. No auto retry loops. */}
          <button type="button" onClick={() => setReloadKey((k) => k + 1)}>
            Retry
          </button>
        </div>
      )}
      {!loading && !error && !hasMore && <p className="status">You have reached the end</p>}
    </main>
  );
}
