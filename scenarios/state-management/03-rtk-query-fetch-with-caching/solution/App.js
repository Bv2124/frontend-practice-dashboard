import { useState } from "react";
import { Provider } from "react-redux";
import "./styles.css";
import { store } from "./store";
import { useGetPostQuery, useGetPostsQuery, useAddPostMutation } from "./apiSlice";
import { useNetworkCalls } from "./fakeApi";

// STEP 6: components just call the generated hooks. No useEffect, no useState for data.
// INTERVIEW TIP: isLoading is true only while there is no data yet. isFetching is true for
// every request, including a background refetch after invalidation.
function PostList({ onSelect }) {
  const { data: posts, isLoading, isFetching, isError, error } = useGetPostsQuery();
  const [addPost, { isLoading: isAdding }] = useAddPostMutation();
  const [title, setTitle] = useState("");

  async function onSubmit(event) {
    event.preventDefault();
    try {
      await addPost(title).unwrap(); // unwrap() throws when the mutation fails
      setTitle("");
    } catch (err) {
      console.log("addPost failed:", err.message);
    }
  }

  if (isLoading) return <section className="panel">Loading posts...</section>;
  if (isError) return <section className="panel error">Could not load: {error.message}</section>;

  return (
    <section className="panel posts">
      <h2>
        Posts {isFetching && <span className="badge">refreshing</span>}
      </h2>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <button className="link" onClick={() => onSelect(post.id)}>
              {post.title}
            </button>
          </li>
        ))}
      </ul>
      <form onSubmit={onSubmit}>
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="New post title" />
        <button type="submit" disabled={isAdding}>
          {isAdding ? "Adding..." : "Add"}
        </button>
      </form>
    </section>
  );
}

function PostDetail({ id }) {
  // `skip` stops the query from running until we have an id.
  // COMMON MISTAKE: calling the hook with an undefined id fires a bad request. Use skip.
  const { data: post, isLoading, isFetching } = useGetPostQuery(id, { skip: id == null });
  if (id == null) return <section className="panel muted">Select a post.</section>;
  if (isLoading) return <section className="panel">Loading post...</section>;
  return (
    <section className="panel">
      <h2>
        {post?.title} {isFetching && <span className="badge">refreshing</span>}
      </h2>
      <p>{post?.body}</p>
    </section>
  );
}

// STEP 7: <Provider> gives every hook access to the store.
export default function App() {
  const [showList, setShowList] = useState(true);
  const [selectedId, setSelectedId] = useState(null);
  const networkCalls = useNetworkCalls();

  return (
    <Provider store={store}>
      <main className="layout">
        <h1>RTK Query</h1>
        <div className="toolbar">
          <span className="badge">Network calls: {networkCalls}</span>
          <button onClick={() => setShowList((v) => !v)}>{showList ? "Hide" : "Show"} list</button>
        </div>
        {showList ? <PostList onSelect={setSelectedId} /> : <section className="panel muted">List hidden. Show it again: no new request.</section>}
        <PostDetail id={selectedId} />
      </main>
    </Provider>
  );
}
