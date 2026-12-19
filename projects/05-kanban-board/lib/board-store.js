/**
 * WHAT:  Storage for the Kanban board: one JSON file (data/board.json) holding an ordered list of cards.
 * WHY:   Interviewers ask "how do you model a board?". A flat, ordered list is the simplest honest answer:
 *        each card has a column, and its place in the array is its place on the board.
 * HOW:
 *   1. Columns are a fixed constant (todo, doing, done). Cards carry a `column` id.
 *   2. The array order IS the display order. A column shows its cards in array order.
 *   3. Moving a card is done by the shared pure function in board-logic.js (the browser uses it too).
 *   4. Every write goes through a queue and a temp-file rename so the file never ends half written.
 * EDGE CASES: unknown column, index past the end (clamped), unknown card id, missing or corrupted file.
 * COMPLEXITY: O(n) per call because we read and rewrite the whole file. Fine for a demo.
 */
import { promises as fs } from "node:fs";
import path from "node:path";
import { moveCard } from "./board-logic";

export const COLUMNS = [
  { id: "todo", title: "To do" },
  { id: "doing", title: "In progress" },
  { id: "done", title: "Done" },
];

// STEP 1: path.join keeps this working on Windows, macOS and Linux.
const DATA_DIR = path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "board.json");

const SEED = [
  { id: "c1", title: "Write the API", column: "done" },
  { id: "c2", title: "Build the board UI", column: "doing" },
  { id: "c3", title: "Drag and drop cards", column: "doing" },
  { id: "c4", title: "Add keyboard friendly move buttons", column: "todo" },
  { id: "c5", title: "Write the README", column: "todo" },
];

// A queue so two requests never read and write the file at the same time.
// COMMON MISTAKE: skipping this makes two quick drags overwrite each other.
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
    return structuredClone(SEED); // first run (or deleted file): start with some demo cards
  }
}

async function writeAll(cards) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(cards, null, 2), "utf8");
  await fs.rename(tmp, FILE);
}

export const isColumn = (id) => COLUMNS.some((c) => c.id === id);

export const listCards = () => exclusive(readAll);

export const addCard = (title, column) =>
  exclusive(async () => {
    const cards = await readAll();
    const card = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), title, column };
    cards.push(card); // new cards go to the bottom of their column
    await writeAll(cards);
    return card;
  });

/**
 * Update a card. `patch` may hold: title, column, index.
 * `index` is the position INSIDE the target column (0 = top).
 */
export const updateCard = (id, patch) =>
  exclusive(async () => {
    const cards = await readAll();
    const current = cards.find((c) => c.id === id);
    if (!current) return null;

    const title = typeof patch.title === "string" && patch.title.trim() ? patch.title.trim() : current.title;
    const moving = patch.column !== undefined || patch.index !== undefined;

    // STEP 3: a plain rename keeps the card where it is; a move reuses the shared pure function.
    const renamed = cards.map((c) => (c.id === id ? { ...c, title } : c));
    const next = moving ? moveCard(renamed, id, patch.column ?? current.column, patch.index) : renamed;
    await writeAll(next);
    return next.find((c) => c.id === id);
  });

export const deleteCard = (id) =>
  exclusive(async () => {
    const cards = await readAll();
    const next = cards.filter((c) => c.id !== id);
    if (next.length === cards.length) return false;
    await writeAll(next);
    return true;
  });
