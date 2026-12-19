import { Suspense, startTransition, useState } from "react";
// TODO 1: import use, useActionState, useOptimistic from react
import { getUser, saveComment } from "./fakeApi";
import "./styles.css";

// ---------- Part A: use() ----------
function UserCard({ userPromise }) {
  // TODO 2: const user = use(userPromise);
  const user = { name: "...", role: "..." };
  return (
    <p>
      <b>{user.name}</b> ({user.role})
    </p>
  );
}

// ---------- Parts B and C: form + optimistic list ----------
function Comments() {
  const [comments, setComments] = useState([{ id: 0, text: "First!" }]);

  // TODO 3 (Part C): const [optimistic, addOptimistic] = useOptimistic(comments, (current, text) => [...current, { id: "pending-" + current.length, text, pending: true }]);

  // TODO 4 (Part B): useActionState with an async action (prevState, formData) that:
  //   - reads formData.get("text"), returns { error: "Write something" } when empty,
  //   - calls addOptimistic(text) BEFORE awaiting saveComment(text),
  //   - on success adds the saved comment to `comments` and returns { error: null, text: "" },
  //   - on failure returns { error: err.message, text } so the input keeps the text.
  const state = { error: null, text: "" };
  const isPending = false;

  return (
    <div>
      <ul>
        {comments.map((c) => (
          <li key={c.id}>{c.text}</li>
        ))}
      </ul>
      {/* TODO 5: use action={formAction} on the form, defaultValue={state.text}, disable the button while pending */}
      <form onSubmit={(e) => e.preventDefault()} className="row">
        <input name="text" defaultValue={state.text} placeholder="Write a comment" />
        <button disabled={isPending}>{isPending ? "Posting..." : "Post"}</button>
      </form>
      {state.error && <p className="error">{state.error}</p>}
    </div>
  );
}

export default function App() {
  const [userId, setUserId] = useState(1);
  // The promise comes from a CACHE, so it is the same object on every render.
  const userPromise = getUser(userId);

  function nextUser() {
    // TODO 6: wrap the update in startTransition so the old card stays visible
    setUserId((id) => (id % 3) + 1);
  }

  return (
    <main className="card">
      <h1>React 19</h1>
      <h3>A. use()</h3>
      <Suspense fallback={<p className="muted">Loading user...</p>}>
        <UserCard userPromise={userPromise} />
      </Suspense>
      <button onClick={nextUser}>Next user</button>

      <h3>B + C. Actions and optimistic UI</h3>
      <Comments />
    </main>
  );
}
