/**
 * WHAT:  A task list with a note input on every row. Adding, reversing and removing
 *        rows keeps each note attached to its own task, because rows use stable keys.
 * WHY:   "Why not use the index as key?" is one of the most common React questions.
 *        This is the hands-on proof.
 * HOW:
 *   1. Give every task a permanent id when it is created.
 *   2. Use key={task.id} on the row.
 *   3. Keep the note input uncontrolled so you can SEE which instance React reuses.
 *   4. Log "mounted <id>" to prove only the new row mounts.
 * EDGE CASES: duplicate keys, ids generated in render (Math.random), static lists
 *             where index keys are harmless.
 */
import { useEffect, useState } from "react";
import "./styles.css";

// STEP 1: ids come from a counter that lives OUTSIDE render.
// Created when a task is created, so a task keeps its id for its whole life.
// COMMON MISTAKE: key={Math.random()} in the map makes a new key every render,
// so every row is destroyed and rebuilt each time.
let nextId = 4;
const createTask = (title) => ({ id: nextId++, title });

const INITIAL_TASKS = [
  { id: 1, title: "Buy milk" },
  { id: 2, title: "Write report" },
  { id: 3, title: "Call the bank" },
];

function TaskRow({ task, onRemove }) {
  // Runs once when this row instance is created. With stable keys, adding one task
  // logs exactly one line. With index keys React reuses rows by position instead.
  useEffect(() => {
    console.log("1. mounted", task.id);
  }, [task.id]);

  return (
    <li>
      <strong>{task.title}</strong>
      {/* Uncontrolled on purpose: the typed text lives in the DOM node. If React
          reuses the wrong node, you see the text on the wrong task. */}
      <input placeholder={`note for task ${task.id}`} />
      <button onClick={() => onRemove(task.id)}>x</button>
    </li>
  );
}

export default function App() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  function addToTop() {
    // Create the task OUTSIDE the updater function. StrictMode calls updaters twice,
    // and createTask is not pure (it bumps the counter).
    const task = createTask(`New task ${nextId}`);
    // Immutable update: build a new array, never push into the old one.
    setTasks((prev) => [task, ...prev]);
  }
  function reverse() {
    // [...prev] copies first, because reverse() mutates the array it is called on.
    setTasks((prev) => [...prev].reverse());
  }
  function removeFirst() {
    setTasks((prev) => prev.slice(1));
  }
  function removeById(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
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
        {tasks.map((task) => (
          // STEP 2: key = the item's own id. Analogy: a name tag that follows the
          // person, not the chair. INTERVIEW TIP: index keys are only safe for
          // lists that are never reordered, filtered or inserted into.
          <TaskRow key={task.id} task={task} onRemove={removeById} />
        ))}
      </ul>
    </main>
  );
}
