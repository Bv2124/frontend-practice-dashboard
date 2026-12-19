/**
 * WHAT:  A todo list with add, toggle, delete, filters and a remaining counter.
 * WHY:   Interviewers use it to check immutable updates on arrays, controlled inputs,
 *        keys, and the idea of "derived data" (do not store what you can compute).
 * HOW:
 *   1. State: `todos` (array), `text` (input) and `filter` (which tab is active).
 *   2. Every change builds a NEW array (spread / map / filter). Never mutate.
 *   3. `visibleTodos` and `activeCount` are computed during render from the state.
 *   4. A <form> gives us "Enter to submit" for free.
 * EDGE CASES: empty or whitespace text, singular "1 item left", empty filtered list,
 *             deleting a todo while a filter is active.
 */
import { useState } from "react";
import "./styles.css";

const INITIAL_ITEMS = [
  { id: 1, text: "Read the question", done: true },
  { id: 2, text: "Build the todo app", done: false },
];

const FILTERS = ["all", "active", "completed"];

export default function App() {
  // STEP 1: state. Three small pieces, each with one job.
  const [todos, setTodos] = useState(INITIAL_ITEMS);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");

  // STEP 2: add a todo.
  // COMMON MISTAKE: todos.push(...) then setTodos(todos). Same reference, no clean re-render.
  function addTodo(event) {
    event.preventDefault(); // stop the browser from reloading the page
    const trimmed = text.trim();
    if (!trimmed) return; // ignore empty or whitespace only input
    // The id is created in the handler, not in render, so it stays stable.
    setTodos((prev) => [...prev, { id: Date.now(), text: trimmed, done: false }]);
    setText("");
  }

  // STEP 3: toggle and delete, both immutable.
  // Analogy: copy the whiteboard, change the copy, show React the new copy.
  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo))
    );
  }
  function deleteTodo(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  // STEP 4: derived data. No extra state, so it can never go out of sync.
  // INTERVIEW TIP: "If I can compute it from existing state, I do not store it."
  const visibleTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.done;
    if (filter === "completed") return todo.done;
    return true;
  });
  const activeCount = todos.filter((todo) => !todo.done).length;

  return (
    <main className="card">
      <h1>Todos</h1>

      <form className="add" onSubmit={addTodo}>
        <input
          type="text"
          aria-label="New todo"
          placeholder="What needs doing?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      {/* STEP 5: filter buttons. aria-pressed tells screen readers which is selected. */}
      <div className="filters" role="group" aria-label="Filter todos">
        {FILTERS.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
          >
            {name[0].toUpperCase() + name.slice(1)}
          </button>
        ))}
      </div>

      <ul>
        {visibleTodos.map((todo) => (
          // COMMON MISTAKE: key={index}. Deleting a middle row would shift the keys
          // and React would reuse the wrong DOM nodes. Use the stable id.
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.done}
              onChange={() => toggleTodo(todo.id)}
              aria-label={`Mark "${todo.text}" as done`}
            />
            <span className={todo.done ? "done" : ""}>{todo.text}</span>
            <span className="spacer" />
            <button type="button" onClick={() => deleteTodo(todo.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      {/* STEP 6: empty state, so the user is never staring at a blank box. */}
      {visibleTodos.length === 0 && <p className="muted">Nothing to show here yet.</p>}

      <p className="muted">
        {activeCount} {activeCount === 1 ? "item" : "items"} left
      </p>
    </main>
  );
}
