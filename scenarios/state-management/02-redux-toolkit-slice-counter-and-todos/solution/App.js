import { useState } from "react";
import { Provider, useDispatch, useSelector } from "react-redux";
import "./styles.css";
import { store } from "./store";
import { decrement, increment, incrementByAmount, reset, selectCount } from "./counterSlice";
import {
  addTodo,
  removeTodo,
  selectFilter,
  selectRemainingCount,
  selectVisibleTodos,
  setFilter,
  toggleTodo,
} from "./todosSlice";

// STEP 7: components. useSelector subscribes to ONE piece of state. useDispatch sends actions.
function Counter() {
  const value = useSelector(selectCount);
  const dispatch = useDispatch();
  return (
    <section className="panel">
      <h2>Counter</h2>
      <p className="count">{value}</p>
      <div className="row">
        <button onClick={() => dispatch(decrement())}>-1</button>
        <button onClick={() => dispatch(increment())}>+1</button>
        <button onClick={() => dispatch(incrementByAmount(10))}>+10</button>
        <button onClick={() => dispatch(reset())}>Reset</button>
      </div>
    </section>
  );
}

function Todos() {
  const [text, setText] = useState("");
  const todos = useSelector(selectVisibleTodos);
  const filter = useSelector(selectFilter);
  const remaining = useSelector(selectRemainingCount);
  const dispatch = useDispatch();

  function onSubmit(event) {
    event.preventDefault();
    dispatch(addTodo(text));
    setText("");
  }

  return (
    <section className="panel">
      <h2>Todos ({remaining} left)</h2>
      <form onSubmit={onSubmit}>
        <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="What needs doing?" />
        <button type="submit">Add</button>
      </form>
      <div className="filters">
        {["all", "active", "done"].map((f) => (
          <button key={f} className={f === filter ? "active" : ""} onClick={() => dispatch(setFilter(f))}>
            {f}
          </button>
        ))}
      </div>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <label className={todo.done ? "done" : ""}>
              <input type="checkbox" checked={todo.done} onChange={() => dispatch(toggleTodo(todo.id))} /> {todo.text}
            </label>
            <button className="danger" onClick={() => dispatch(removeTodo(todo.id))}>
              x
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function App() {
  // STEP 8: <Provider> puts the store into context so every child can use useSelector.
  // COMMON MISTAKE: forgetting the Provider throws "could not find react-redux context value".
  return (
    <Provider store={store}>
      <main className="layout">
        <h1>Redux Toolkit</h1>
        <Counter />
        <Todos />
      </main>
    </Provider>
  );
}
