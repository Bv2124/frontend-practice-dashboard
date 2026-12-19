import { useSyncExternalStore } from "react";

// A fake backend with delays. No real network. Data lives in memory.
let todos = [
  { id: 1, title: "Read about query keys", done: true },
  { id: 2, title: "Add a mutation", done: false },
  { id: 3, title: "Invalidate the list", done: false },
];
let nextId = 4;

// Every call counts as a "network call", so the UI can prove what is cached.
let networkCalls = 0;
const listeners = new Set();
function track() {
  networkCalls += 1;
  listeners.forEach((listener) => listener());
}
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchTodos(filter = "all") {
  track();
  await sleep(400);
  if (filter === "active") return todos.filter((t) => !t.done).map((t) => ({ ...t }));
  if (filter === "done") return todos.filter((t) => t.done).map((t) => ({ ...t }));
  return todos.map((t) => ({ ...t }));
}

export async function addTodo(title) {
  track();
  await sleep(300);
  // A title of "fail" simulates a server error.
  if (title.trim().toLowerCase() === "fail") throw new Error("Server said no (title was 'fail')");
  if (!title.trim()) throw new Error("Title is required");
  const todo = { id: nextId++, title: title.trim(), done: false };
  todos = [...todos, todo];
  return { ...todo };
}

export async function toggleTodo(id) {
  track();
  await sleep(200);
  todos = todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
  return todos.find((t) => t.id === id);
}

export function useNetworkCalls() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => networkCalls
  );
}
