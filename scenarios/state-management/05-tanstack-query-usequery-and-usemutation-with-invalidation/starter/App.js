import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./styles.css";
import { useAddTodo, useToggleTodo, useTodos } from "./queries";
import { useNetworkCalls } from "./fakeApi";

// One client for the whole app, created OUTSIDE the component so its cache survives re-renders.
const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false } }, // fail fast in this demo
});

function Todos() {
  const [filter, setFilter] = useState("all");
  const [title, setTitle] = useState("");
  const { data: todos = [], isPending, isFetching, isError, error } = useTodos(filter);
  const addTodoMutation = useAddTodo();
  const toggleMutation = useToggleTodo();
  const networkCalls = useNetworkCalls();

  function onSubmit(event) {
    event.preventDefault();
    addTodoMutation.mutate(title, {
      onSuccess: () => setTitle(""), // per call callback: runs only for this submit
    });
  }

  return (
    <main className="layout">
      <h1>TanStack Query</h1>
      <div className="toolbar">
        <span className="badge">Network calls: {networkCalls}</span>
        {isFetching && <span className="badge">refreshing</span>}
      </div>

      <section className="panel">
        <h2>Todos</h2>
        <div className="filters">
          {["all", "active", "done"].map((f) => (
            <button key={f} className={f === filter ? "active" : ""} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        {isPending && <p className="muted">Loading...</p>}
        {isError && <p className="error">Could not load: {error.message}</p>}
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <label className={todo.done ? "done" : ""}>
                <input type="checkbox" checked={todo.done} onChange={() => toggleMutation.mutate(todo.id)} /> {todo.title}
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel">
        <h2>Add a todo</h2>
        <form onSubmit={onSubmit}>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder='Try "fail"' />
          <button type="submit" disabled={addTodoMutation.isPending}>
            {addTodoMutation.isPending ? "Saving..." : "Add"}
          </button>
        </form>
        {addTodoMutation.isError && <p className="error">{addTodoMutation.error.message}</p>}
      </section>
    </main>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Todos />
    </QueryClientProvider>
  );
}
