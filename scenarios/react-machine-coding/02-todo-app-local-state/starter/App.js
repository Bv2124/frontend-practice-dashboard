import { useState } from "react";
import "./styles.css";

// A little seed data so the UI is not empty when you start.
const INITIAL_ITEMS = [
  { id: 1, text: "Read the question", done: true },
  { id: 2, text: "Build the todo app", done: false },
];

export default function App() {
  const [todos, setTodos] = useState(INITIAL_ITEMS);
  const [text, setText] = useState("");
  // TODO: add a `filter` state: "all" | "active" | "completed".

  // TODO: implement addTodo. Trim the text, ignore empty text, add a NEW array
  // with a unique id (Date.now() is fine), then clear the input.
  // Hint: call event.preventDefault() so the form does not reload the page.
  function addTodo(event) {
    event.preventDefault();
  }

  // TODO: implement toggleTodo(id). Hint: todos.map and { ...todo, done: !todo.done }.
  function toggleTodo(id) {}

  // TODO: implement deleteTodo(id). Hint: todos.filter.
  function deleteTodo(id) {}

  // TODO: derive `visibleTodos` from `todos` and `filter` (do not store it in state).
  const visibleTodos = todos;

  // TODO: derive the number of active (not done) todos.
  const activeCount = 0;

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

      {/* TODO: render the All / Active / Completed buttons and set the filter on click. */}

      <ul>
        {visibleTodos.map((todo) => (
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

      {/* TODO: show a friendly message when visibleTodos is empty. */}
      <p className="muted">{activeCount} items left</p>
    </main>
  );
}
