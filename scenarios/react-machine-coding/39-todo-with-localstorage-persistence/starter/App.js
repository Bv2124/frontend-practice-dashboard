import { useState } from "react";
import "./styles.css";

const KEY = "todos-v1";

// TODO: write useLocalStorage(key, initialValue) returning [value, setValue] like useState.
// 1. Lazy initial state: useState(() => { read + JSON.parse inside try/catch; validate with Array.isArray; fall back to initialValue })
// 2. useEffect: localStorage.setItem(key, JSON.stringify(value)) whenever value changes (wrap in try/catch too).
function useLocalStorage(key, initialValue) {
  return useState(initialValue); // currently NOT persisted
}

const FILTERS = ["All", "Active", "Done"];

export default function App() {
  const [todos, setTodos] = useLocalStorage(KEY, []);
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState("All");

  // TODO: derive `visible` from todos and filter (All / Active / Done).
  const visible = todos;
  // TODO: derive how many todos are still active.
  const left = 0;

  function addTodo(event) {
    event.preventDefault();
    // TODO: trim the title, ignore blanks, append { id: crypto.randomUUID(), title, done: false } (new array), clear the input.
  }

  // TODO: toggleTodo(id): flip `done` for the matching todo (map + spread).
  function toggleTodo(id) {}

  // TODO: deleteTodo(id) and clearCompleted().
  function deleteTodo(id) {}
  function clearCompleted() {}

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
            <button onClick={() => deleteTodo(todo.id)} aria-label={`Delete ${todo.title}`}>Delete</button>
          </li>
        ))}
      </ul>

      <div className="footer">
        <span>{left} items left</span>
        <button onClick={clearCompleted}>Clear completed</button>
      </div>
    </main>
  );
}
