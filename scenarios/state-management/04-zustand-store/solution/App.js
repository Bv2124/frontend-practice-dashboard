import { useRef } from "react";
import { useShallow } from "zustand/react/shallow";
import "./styles.css";
import { selectRemaining, selectVisibleTasks, useTaskStore } from "./useTaskStore";

// Counts how many times the component that calls it has rendered.
function useRenderCount() {
  const count = useRef(0);
  count.current += 1;
  return count.current;
}

function AddTask() {
  // Selecting only the action: it never changes, so this component never re-renders because of the store.
  const addTask = useTaskStore((s) => s.addTask);
  const renders = useRenderCount();

  function onSubmit(event) {
    event.preventDefault();
    // An UNCONTROLLED input: read the value on submit. No state, so typing does not re-render.
    const form = event.currentTarget;
    addTask(new FormData(form).get("title"));
    form.reset();
  }
  return (
    <section className="panel">
      <h2>
        Add task <span className="badge">renders: {renders}</span>
      </h2>
      <form onSubmit={onSubmit}>
        <input type="text" name="title" placeholder="New task" aria-label="New task" />
        <button type="submit">Add</button>
      </form>
    </section>
  );
}

function Filters() {
  const filter = useTaskStore((s) => s.filter);
  const setFilter = useTaskStore((s) => s.setFilter);
  const renders = useRenderCount();
  return (
    <section className="panel">
      <h2>
        Filter <span className="badge">renders: {renders}</span>
      </h2>
      <div className="filters">
        {["all", "active", "done"].map((f) => (
          <button key={f} className={f === filter ? "active" : ""} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
    </section>
  );
}

function TaskList() {
  // useShallow compares the ARRAY items, not the array reference, so a fresh array is fine.
  const tasks = useTaskStore(useShallow(selectVisibleTasks));
  const toggleTask = useTaskStore((s) => s.toggleTask);
  const removeTask = useTaskStore((s) => s.removeTask);
  const renders = useRenderCount();
  return (
    <section className="panel">
      <h2>
        Tasks <span className="badge">renders: {renders}</span>
      </h2>
      {tasks.length === 0 && <p className="muted">Nothing here.</p>}
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <label className={task.done ? "done" : ""}>
              <input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} /> {task.title}
            </label>
            <button className="danger" onClick={() => removeTask(task.id)}>
              x
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Stats() {
  // A selector that returns a NUMBER is always safe: it is compared by value.
  const remaining = useTaskStore(selectRemaining);
  const clearDone = useTaskStore((s) => s.clearDone);
  const renders = useRenderCount();
  return (
    <section className="panel">
      <h2>
        Stats <span className="badge">renders: {renders}</span>
      </h2>
      <p>{remaining} left</p>
      <button onClick={clearDone}>Clear done</button>
    </section>
  );
}

export default function App() {
  return (
    <main className="layout">
      <h1>Zustand</h1>
      <AddTask />
      <Filters />
      <TaskList />
      <Stats />
    </main>
  );
}
