/**
 * WHAT:  A tiny "database" that keeps todos in a local JSON file (data/todos.json).
 * WHY:   Lets the project be full-stack without installing or touching any real database.
 * HOW:
 *   1. Read the whole file into an array (or [] if it does not exist yet).
 *   2. Change the array in memory.
 *   3. Write the file back (to a temp file first, then rename, so it never ends half-written).
 * EDGE CASES: missing folder, missing or corrupted file, two requests at the same time.
 * COMPLEXITY: every call reads and writes the whole file, which is fine for a demo (O(n)).
 */
import { promises as fs } from "node:fs";
import path from "node:path";

// STEP 1: path.join keeps this working on Windows, macOS and Linux.
const DATA_DIR = path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "todos.json");

// A simple queue: each operation waits for the previous one.
// COMMON MISTAKE: two requests reading and writing at the same time overwrite each other.
let queue = Promise.resolve();
function exclusive(task) {
  const run = queue.then(task, task);
  queue = run.catch(() => {});
  return run;
}

async function readAll() {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch {
    return []; // first run, or the file was deleted
  }
}

async function writeAll(todos) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(todos, null, 2), "utf8");
  await fs.rename(tmp, FILE); // STEP 3: swap in the new file in one step
}

export const listTodos = () => exclusive(readAll);

export const addTodo = (title) =>
  exclusive(async () => {
    const todos = await readAll();
    const todo = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), title, done: false };
    todos.push(todo);
    await writeAll(todos);
    return todo;
  });

export const updateTodo = (id, patch) =>
  exclusive(async () => {
    const todos = await readAll();
    const todo = todos.find((t) => t.id === id);
    if (!todo) return null;
    if (typeof patch.title === "string" && patch.title.trim()) todo.title = patch.title.trim();
    if (typeof patch.done === "boolean") todo.done = patch.done;
    await writeAll(todos);
    return todo;
  });

export const deleteTodo = (id) =>
  exclusive(async () => {
    const todos = await readAll();
    const next = todos.filter((t) => t.id !== id);
    if (next.length === todos.length) return false;
    await writeAll(next);
    return true;
  });
