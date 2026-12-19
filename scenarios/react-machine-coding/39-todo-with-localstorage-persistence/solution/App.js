/**
 * WHAT:  A todo list that survives a page refresh using localStorage.
 * WHY:   Tests custom hooks, lazy initial state, effects, and defensive coding around
 *        browser storage (strings only, may be missing, corrupt or full).
 * HOW:
 *   1. useLocalStorage(key, initial) returns [value, setValue] like useState.
 *   2. It reads ONCE with lazy initial state, inside try/catch, and checks the shape.
 *   3. A useEffect writes JSON back whenever the value changes.
 *   4. The visible list and the "items left" count are derived, not stored.
 * EDGE CASES: missing key, invalid JSON, value that is not an array, quota errors,
 *             blank titles, clearing completed items.
 */
import { useEffect, useState } from "react";
import "./styles.css";

const KEY = "todos-v1";

// STEP 1: the reusable hook. Analogy: a notebook in your bag. Open it once when you
// sit down, copy your desk back into it whenever the desk changes.
function useLocalStorage(key, initialValue) {
  // Lazy initial state: the function runs only on the first render.
  // COMMON MISTAKE: useState(JSON.parse(localStorage.getItem(key))) parses on EVERY render
  // and throws on null / bad JSON.
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return initialValue;
      const parsed = JSON.parse(raw);
      // Validate the shape: other code, old versions or users may have left anything here.
      return Array.isArray(parsed) ? parsed : initialValue;
    } catch {
      return initialValue; // invalid JSON or storage blocked
    }
  });

  // STEP 2: write whenever the value changes.
  // INTERVIEW TIP: one effect = one place that saves. No handler can forget to persist.
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value)); // strings only!
    } catch {
      // Quota exceeded or private mode. The app still works, it just will not persist.
    }
  }, [key, value]);

  return [value, setValue];
}

const FILTERS = ["All", "Active", "Done"];

export default function App() {
  // STEP 3: use it exactly like useState.
  const [todos, setTodos] = useLocalStorage(KEY, []);
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState("All");

  // STEP 4: derived data. Never keep a second "filtered" copy in state.
  const visible = todos.filter((t) => (filter === "Active" ? !t.done : filter === "Done" ? t.done : true));
  const left = todos.filter((t) => !t.done).length;
  const hasDone = todos.length > left;

  // All updates create NEW arrays. COMMON MISTAKE: todos.push(...) then setTodos(todos)
  // keeps the same reference, so React skips the render and the effect never saves.
  function addTodo(event) {
    event.preventDefault();
    const text = title.trim();
    if (!text) return;
    // randomUUID survives refreshes, so ids never collide with the loaded data.
    setTodos((list) => [...list, { id: crypto.randomUUID(), title: text, done: false }]);
    setTitle("");
  }

  function toggleTodo(id) {
    setTodos((list) => list.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTodo(id) {
    setTodos((list) => list.filter((t) => t.id !== id));
  }

  function clearCompleted() {
    setTodos((list) => list.filter((t) => !t.done));
  }

  return (
    <main className="card">
      <h1>Todos</h1>
      <form onSubmit={addTodo}>
        <input aria-label="New todo" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What needs doing?" />
        <button type="submit">Add</button>
      </form>

      <div className="filters">
        {FILTERS.map((f) => (
          <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      {visible.length === 0 && <p className="empty">Nothing here yet.</p>}
      <ul className="list">
        {visible.map((todo) => (
          <li key={todo.id} className={todo.done ? "item done" : "item"}>
            <input type="checkbox" checked={todo.done} onChange={() => toggleTodo(todo.id)} aria-label={`Mark ${todo.title} done`} />
            <span>{todo.title}</span>
            <button onClick={() => deleteTodo(todo.id)} aria-label={`Delete ${todo.title}`}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      <div className="footer">
        <span>
          {left} {left === 1 ? "item" : "items"} left
        </span>
        <button onClick={clearCompleted} disabled={!hasDone}>
          Clear completed
        </button>
      </div>
    </main>
  );
}
