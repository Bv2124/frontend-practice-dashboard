import { useEffect, useState } from "react";
import "./styles.css";

// TODO: tasks need a permanent unique id created WHEN the task is created.
// Hint: keep a counter outside the component (let nextId = 4) and a createTask(title) helper.
const INITIAL_TASKS = [
  { title: "Buy milk" },
  { title: "Write report" },
  { title: "Call the bank" },
];

function TaskRow({ task, onRemove }) {
  useEffect(() => {
    console.log("1. mounted", task.title);
  }, [task.title]);

  return (
    <li>
      <strong>{task.title}</strong>
      {/* Uncontrolled on purpose: watch which row keeps the text you typed. */}
      <input placeholder={`note for ${task.title}`} />
      <button onClick={() => onRemove(task)}>x</button>
    </li>
  );
}

export default function App() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  function addToTop() {
    // TODO: use your createTask helper so the new task gets an id.
    setTasks((prev) => [{ title: `New task ${prev.length + 1}` }, ...prev]);
  }
  function reverse() {
    setTasks((prev) => [...prev].reverse());
  }
  function removeFirst() {
    setTasks((prev) => prev.slice(1));
  }
  function remove(task) {
    // TODO: remove by id once tasks have one.
    setTasks((prev) => prev.filter((t) => t !== task));
  }

  return (
    <main className="card">
      <h1>Stable keys</h1>
      <div className="row">
        <button onClick={addToTop}>Add task at top</button>
        <button onClick={reverse}>Reverse</button>
        <button onClick={removeFirst}>Remove first</button>
      </div>
      <p className="muted">Type a note in a row, then add, reverse or remove. Notes must follow their task.</p>

      <ul className="list">
        {tasks.map((task, index) => (
          // TODO: the index is a bad key here. Use the task's own stable id instead.
          <TaskRow key={index} task={task} onRemove={remove} />
        ))}
      </ul>
    </main>
  );
}
