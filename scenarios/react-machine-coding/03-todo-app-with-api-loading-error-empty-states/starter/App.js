import { useEffect, useState } from "react";
import { apiConfig, fetchTodos, createTodo, removeTodo } from "./fakeApi";
import "./styles.css";

export default function App() {
  const [todos, setTodos] = useState([]);
  // TODO: model the request with a status: "loading" | "error" | "success".
  // For now the UI is stuck on "loading" so you can see where each branch goes.
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const [text, setText] = useState("");
  const [saving, setSaving] = useState(false);
  const [mode, setMode] = useState(apiConfig.mode);

  // TODO: load the todos with fetchTodos() when the component mounts and whenever
  // `reloadKey` changes. Set the status to "loading" first, then "success" or "error".
  // Hint: use an `ignore` flag and return a cleanup function that sets it to true.
  useEffect(() => {}, [reloadKey]);

  // TODO: call createTodo(text.trim()), set `saving` while waiting, append the created
  // todo on success, show an error and keep the text on failure.
  async function handleAdd(event) {
    event.preventDefault();
  }

  // TODO: call removeTodo(id), then remove the todo from state when it succeeds.
  async function handleDelete(id) {}

  function changeMode(event) {
    apiConfig.mode = event.target.value; // the fake API reads this on every call
    setMode(event.target.value);
  }

  return (
    <main className="card">
      <h1>Todos (API)</h1>

      {/* Simulation controls (already done for you). */}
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
        <button type="submit">Add</button>
      </form>

      {/* TODO: render one branch per status: loading, error (+ Retry button), empty, list. */}
      {status === "loading" && <p className="status">Loading...</p>}
      {error && <p className="error">{error}</p>}
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span>{todo.text}</span>
            <span style={{ flex: 1 }} />
            <button type="button" onClick={() => handleDelete(todo.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
