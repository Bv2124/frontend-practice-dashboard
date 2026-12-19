/**
 * A tiny fake backend. It lives in memory and answers after a delay, like a real server.
 * You do NOT need to edit this file. Read it to see what the "server" promises.
 *
 *   apiConfig.mode = "ok"     -> everything works
 *   apiConfig.mode = "empty"  -> fetchTodos() returns an empty list
 *   apiConfig.mode = "error"  -> every call rejects with an Error
 *
 * The app has a "Simulate" dropdown that changes `apiConfig.mode` for you.
 */
export const apiConfig = { mode: "ok" };

const DELAY_MS = 700;
let nextId = 4;
let db = [
  { id: 1, text: "Learn useEffect", done: true },
  { id: 2, text: "Handle loading state", done: false },
  { id: 3, text: "Handle error state", done: false },
];

// Resolves with `value` after DELAY_MS, or rejects when the mode is "error".
function respond(value) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (apiConfig.mode === "error") reject(new Error("Network error: could not reach the server"));
      else resolve(value);
    }, DELAY_MS);
  });
}

// GET /todos -> [{ id, text, done }]
export function fetchTodos() {
  return respond(apiConfig.mode === "empty" ? [] : db.map((t) => ({ ...t })));
}

// POST /todos -> the created todo
export function createTodo(text) {
  const todo = { id: nextId++, text, done: false };
  db = [...db, todo];
  return respond({ ...todo });
}

// DELETE /todos/:id -> { id }
export function removeTodo(id) {
  db = db.filter((t) => t.id !== id);
  return respond({ id });
}
