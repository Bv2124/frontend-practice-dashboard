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

  const listRef = useRef(null); // the scrolling container (the observer's root)
  const sentinelRef = useRef(null); // an empty element after the last post

  // Fetch the current page and append it. (Already done, read it first.)
  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");
    fetchPosts(page)
      .then((data) => {
        if (ignore) return;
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
    return () => {
      ignore = true;
    };
  }, [page, reloadKey]);

  // TODO: create an IntersectionObserver that watches `sentinelRef.current`.
  // When it is intersecting AND hasMore AND !loading AND !error, call setPage(p => p + 1).
  // Hint: new IntersectionObserver(callback, { root: listRef.current }), observer.observe(node),
  // and return () => observer.disconnect() so it is cleaned up.
  // Hint: add hasMore, loading and error to the dependency array.
  useEffect(() => {}, []);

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
        {/* The sentinel. When this scrolls into view we want the next page. */}
        <li className="sentinel" ref={sentinelRef} aria-hidden="true" />
      </ul>

      {/* TODO: show "Loading more...", the error with a Retry button, and the end message. */}
      {loading && <p className="status">Loading more...</p>}
    </main>
  );
}
