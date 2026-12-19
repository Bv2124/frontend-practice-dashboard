"use client";
/**
 * WHAT:  The todo page: list, add, toggle and delete, with loading / error / empty states.
 * WHY:   The "UI" half of a full-stack todo app. Interviewers look for the three states.
 * HOW:
 *   1. Load todos from /api/todos when the page opens.
 *   2. Every action calls the API, then updates local state from the response.
 *   3. Show Loading..., an error message, or an empty message instead of a blank page.
 */
import { useEffect, useState } from "react";

export default function Page() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // STEP 1: load once on mount.
  useEffect(() => {
    fetch("/api/todos")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("Could not load todos"))))
      .then(setTodos)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // A small helper so every call handles errors the same way.
  async function call(url, options) {
    setError("");
    const res = await fetch(url, { headers: { "Content-Type": "application/json" }, ...options });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || "Request failed");
    }
    return res.status === 204 ? null : res.json();
  }

  async function addTodo(event) {
    event.preventDefault();
    if (!title.trim()) return;
    try {
      const todo = await call("/api/todos", { method: "POST", body: JSON.stringify({ title }) });
      setTodos((list) => [...list, todo]); // COMMON MISTAKE: never push into state, create a new array
      setTitle("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function toggle(todo) {
    try {
      const updated = await call(`/api/todos/${todo.id}`, { method: "PUT", body: JSON.stringify({ done: !todo.done }) });
      setTodos((list) => list.map((t) => (t.id === todo.id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function remove(todo) {
    try {
      await call(`/api/todos/${todo.id}`, { method: "DELETE" });
      setTodos((list) => list.filter((t) => t.id !== todo.id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main>
      <h1>Full-stack Todo</h1>
      <form onSubmit={addTodo}>
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What needs doing?" aria-label="New todo" />
        <button type="submit">Add</button>
      </form>

      {error && <p className="error">{error}</p>}
      {loading && <p className="muted">Loading...</p>}
      {!loading && todos.length === 0 && !error && <p className="muted">Nothing to do yet. Add your first todo above.</p>}

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <input type="checkbox" checked={todo.done} onChange={() => toggle(todo)} aria-label={`Mark ${todo.title} as done`} />
            <span className={todo.done ? "done" : ""}>{todo.title}</span>
            <button className="link" onClick={() => remove(todo)}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
