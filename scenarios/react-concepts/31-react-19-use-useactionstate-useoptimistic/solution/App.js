/**
 * WHAT:  A profile + comments panel using React 19: use(), useActionState, useOptimistic.
 * WHY:   React 19 async primitives are the hot topic. Interviewers check that you know
 *        stable promises, Actions, pending state and optimistic rollback.
 * HOW:
 *   1. UserCard reads a stable promise with use(); Suspense shows the fallback.
 *   2. The comment form uses <form action> with useActionState (state + pending).
 *   3. useOptimistic shows the new comment instantly; it reverts when the action ends.
 *   4. startTransition keeps the old user visible while the next one loads.
 * EDGE CASES: unstable promise (infinite suspend), failure (rollback + keep text),
 *             empty input, addOptimistic outside an action, double submit while pending.
 */
import { Suspense, startTransition, use, useActionState, useOptimistic, useState } from "react";
import { getUser, saveComment } from "./fakeApi";
import "./styles.css";

// ---------- Part A: use() ----------
function UserCard({ userPromise }) {
  // STEP 1: use() reads the promise. While pending, this component SUSPENDS and the
  // nearest <Suspense> shows its fallback. No useEffect, no isLoading state.
  // Analogy: waiting at the table until the dish arrives.
  // COMMON MISTAKE: creating the promise HERE (use(fetchUser())) gives a new promise
  // on every render, so it suspends forever. Keep it stable: cache, parent or props.
  const user = use(userPromise);
  return (
    <p>
      <b>{user.name}</b> ({user.role})
    </p>
  );
}

// ---------- Parts B and C: form + optimistic list ----------
function Comments() {
  // The REAL list (the truth). The optimistic list is derived from it.
  const [comments, setComments] = useState([{ id: 0, text: "First!" }]);

  // STEP 2: useOptimistic(truth, reducer). While an action runs, `optimistic` is
  // reducer(truth, input). When the action ends, it snaps back to `truth`.
  // The reducer must be PURE: no Date.now() or random ids.
  const [optimistic, addOptimistic] = useOptimistic(comments, (current, text) => [
    ...current,
    { id: "pending-" + current.length, text, pending: true },
  ]);

  // STEP 3: useActionState(action, initialState) => [state, formAction, isPending].
  // The action receives the previous state and the form data and returns the NEXT state.
  const [state, formAction, isPending] = useActionState(
    async (prevState, formData) => {
      const text = String(formData.get("text") ?? "").trim();
      if (!text) return { error: "Write something", text: "" };

      // STEP 4: show the result immediately. INTERVIEW TIP: call it before the await,
      // inside the action, otherwise React warns and there is no rollback.
      addOptimistic(text);
      try {
        const saved = await saveComment(text);
        setComments((list) => [...list, saved]); // the truth now contains the comment
        return { error: null, text: "" };
      } catch (err) {
        // Expected failure: return it as state instead of throwing. The optimistic
        // item disappears by itself because `comments` never received it.
        return { error: err.message, text };
      }
    },
    { error: null, text: "" }
  );

  return (
    <div>
      <ul>
        {optimistic.map((c) => (
          <li key={c.id} style={{ opacity: c.pending ? 0.5 : 1 }}>
            {c.text} {c.pending && <span className="muted">(sending...)</span>}
          </li>
        ))}
      </ul>
      {/* STEP 5: a function as `action`. React calls it with FormData, tracks pending,
          and resets uncontrolled fields afterwards. We re-fill the text after an error
          through `defaultValue` + `key`, because a failed post should keep the text. */}
      <form action={formAction} className="row">
        <input key={state.text} name="text" defaultValue={state.text} placeholder="Write a comment" />
        <button disabled={isPending}>{isPending ? "Posting..." : "Post"}</button>
      </form>
      {state.error && <p className="error">{state.error}</p>}
    </div>
  );
}

export default function App() {
  const [userId, setUserId] = useState(1);
  // STEP 6: getUser caches per id, so this is the SAME promise on every render.
  const userPromise = getUser(userId);

  function nextUser() {
    // A transition keeps the current card on screen instead of flashing the fallback.
    startTransition(() => setUserId((id) => (id % 3) + 1));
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
