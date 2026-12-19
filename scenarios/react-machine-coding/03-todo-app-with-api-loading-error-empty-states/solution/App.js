/**
 * WHAT:  A todo list backed by a (fake) API with loading, error, empty and success states.
 * WHY:   Real apps are async. Interviewers check that you handle every state of a request,
 *        clean up effects, and update the UI only after the server confirms.
 * HOW:
 *   1. `status` ("loading" | "error" | "success") + `todos` describe the request.
 *   2. An effect loads the list. Its cleanup sets `ignore = true` so stale results are dropped.
 *   3. `reloadKey` in the dependency array gives us Retry / Reload for free.
 *   4. Add and delete are separate mutations with their own pending and error handling.
 * EDGE CASES: empty list, server error, failed add keeps the typed text, double submit,
 *             unmount during a request, StrictMode running the effect twice.
 */
import { useEffect, useState } from "react";
import { apiConfig, fetchTodos, createTodo, removeTodo } from "./fakeApi";
import "./styles.css";

export default function App() {
  const [todos, setTodos] = useState([]);
  // STEP 1: model the request as a status, not as several loose booleans.
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const [text, setText] = useState("");
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState("");
  const [mode, setMode] = useState(apiConfig.mode);

  // STEP 2: load the list.
  useEffect(() => {
    // `ignore` = "this effect run is outdated, drop its result".
    // Analogy: you changed your order, so you ignore the old waiter's answer.
    let ignore = false;
    setStatus("loading");
    setError("");

    fetchTodos()
      .then((data) => {
        if (ignore) return;
        setTodos(data);
        setStatus("success");
      })
      .catch((err) => {
        if (ignore) return;
        setError(err.message);
        setStatus("error");
      });

    // COMMON MISTAKE: no cleanup. Under StrictMode this effect runs twice in development,
    // and a slow old response could overwrite the new one.
    return () => {
      ignore = true;
    };
    // INTERVIEW TIP: bumping `reloadKey` re-runs the effect, so Retry needs no extra code.
  }, [reloadKey]);

  // STEP 3: add. Wait for the server, then use the todo it returns (the server owns the id).
  async function handleAdd(event) {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || saving) return; // ignore empty input and double submits
    setSaving(true);
    setActionError("");
    try {
      const created = await createTodo(trimmed);
      setTodos((prev) => [...prev, created]);
      setText(""); // clear only after success, so a failure keeps the user's text
    } catch (err) {
      setActionError(err.message);
    } finally {
      setSaving(false);
    }
  }

  // STEP 4: delete. Remove from the UI only after the server says OK.
  async function handleDelete(id) {
    setActionError("");
    try {
      await removeTodo(id);
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    } catch (err) {
      setActionError(err.message);
    }
  }

  function changeMode(event) {
    apiConfig.mode = event.target.value; // the fake API reads this on every call
    setMode(event.target.value);
  }

  // STEP 5: pick what to show. One branch per status, empty list is part of "success".
  let content;
  if (status === "loading") {
    content = (
      <p className="status" role="status">
        Loading...
      </p>
    );
  } else if (status === "error") {
    content = (
      <div className="status error" role="alert">
        <p>{error}</p>
        <button type="button" onClick={() => setReloadKey((k) => k + 1)}>
          Retry
        </button>
      </div>
    );
  } else if (todos.length === 0) {
    content = <p className="status">No todos yet. Add your first one!</p>;
  } else {
    content = (
      <ul>
        {/* COMMON MISTAKE: key={index}. The server gives us a stable id. */}
        {todos.map((todo) => (
          <li key={todo.id}>
            <span>{todo.text}</span>
            <span className="spacer" />
            <button type="button" onClick={() => handleDelete(todo.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <main className="card">
      <h1>Todos (API)</h1>

      <div className="sim">
        <label>
          Simulate:{" "}
          <select value={mode} onChange={changeMode}>
            <option value="ok">OK</option>
            <option value="empty">Empty</option>
            <option value="error">Error</option>
          </select>
        </label>
        <button type="button" onClick={() => setReloadKey((k) => k + 1)}>
          Reload
        </button>
      </div>

      <form className="add" onSubmit={handleAdd}>
        <input
          type="text"
          aria-label="New todo"
          placeholder="Add a todo"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" disabled={saving}>
          {saving ? "Adding..." : "Add"}
        </button>
      </form>
      {actionError && (
        <p className="error" role="alert">
          {actionError}
        </p>
      )}

      {content}
    </main>
  );
}
