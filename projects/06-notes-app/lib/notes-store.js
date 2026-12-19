/**
 * WHAT:  Storage for notes in a local JSON file (data/notes.json), plus the search and tag filter logic.
 * WHY:   Search and tags are the whole point of this exercise, so the filter is one small pure function
 *        (filterNotes) that is easy to explain and to unit test.
 * HOW:
 *   1. Read the file (or the seed notes on the first run), change the array, write it back via a temp file.
 *   2. Tags are normalised (trimmed, lower case, no duplicates) every time a note is saved.
 *   3. filterNotes keeps notes that match the text query (title, body or tag) AND the selected tag.
 *   4. allTags counts how many notes use each tag, for the tag filter chips.
 * EDGE CASES: empty query, query with only spaces, mixed case, duplicate tags, missing or corrupted file.
 * COMPLEXITY: filterNotes is O(n * length of text). Fine for hundreds of notes; use a real index beyond that.
 */
import { promises as fs } from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "notes.json");

const now = () => new Date().toISOString();

const SEED = [
  { id: "n1", title: "React useEffect cleanup", body: "Return a function from useEffect to clear timers, listeners and subscriptions.", tags: ["react", "interview"], updatedAt: "2026-01-05T10:00:00.000Z" },
  { id: "n2", title: "Groceries", body: "Milk, eggs, rice, tomatoes and coffee.", tags: ["personal"], updatedAt: "2026-01-04T09:00:00.000Z" },
  { id: "n3", title: "Debounce vs throttle", body: "Debounce waits for a pause. Throttle runs at most once per interval.", tags: ["javascript", "interview"], updatedAt: "2026-01-03T08:30:00.000Z" },
];

// A queue so two requests never read and write the file at the same time.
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
    return structuredClone(SEED); // first run: demo notes so the search has something to find
  }
}

async function writeAll(notes) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(notes, null, 2), "utf8");
  await fs.rename(tmp, FILE);
}

// STEP 2: "React", " react " and "react" are the same tag.
export function normalizeTags(tags) {
  if (!Array.isArray(tags)) return [];
  const clean = tags.filter((t) => typeof t === "string").map((t) => t.trim().toLowerCase()).filter(Boolean);
  return [...new Set(clean)]; // Set removes duplicates
}

// STEP 3: the search. Case insensitive, matches title, body or any tag.
export function filterNotes(notes, query = "", tag = "") {
  const q = query.trim().toLowerCase();
  const wantedTag = tag.trim().toLowerCase();
  return notes.filter((note) => {
    if (wantedTag && !note.tags.includes(wantedTag)) return false;
    if (!q) return true;
    // COMMON MISTAKE: comparing without toLowerCase() makes "React" and "react" different.
    return note.title.toLowerCase().includes(q) || note.body.toLowerCase().includes(q) || note.tags.some((t) => t.includes(q));
  });
}

// STEP 4: [{ tag: "react", count: 2 }, ...] sorted by name.
export function allTags(notes) {
  const counts = new Map();
  for (const note of notes) for (const t of note.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts.entries()].map(([tag, count]) => ({ tag, count })).sort((a, b) => a.tag.localeCompare(b.tag));
}

const newestFirst = (a, b) => b.updatedAt.localeCompare(a.updatedAt);

// The list endpoint returns the filtered notes AND the tag counts of ALL notes (so chips do not vanish while searching).
export const searchNotes = (query, tag) =>
  exclusive(async () => {
    const notes = await readAll();
    return { notes: filterNotes(notes, query, tag).sort(newestFirst), tags: allTags(notes), total: notes.length };
  });

export const addNote = ({ title, body, tags }) =>
  exclusive(async () => {
    const notes = await readAll();
    const note = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), title, body, tags: normalizeTags(tags), updatedAt: now() };
    await writeAll([note, ...notes]);
    return note;
  });

export const updateNote = (id, patch) =>
  exclusive(async () => {
    const notes = await readAll();
    const note = notes.find((n) => n.id === id);
    if (!note) return null;
    if (typeof patch.title === "string" && patch.title.trim()) note.title = patch.title.trim();
    if (typeof patch.body === "string") note.body = patch.body;
    if (patch.tags !== undefined) note.tags = normalizeTags(patch.tags);
    note.updatedAt = now();
    await writeAll(notes);
    return note;
  });

export const deleteNote = (id) =>
  exclusive(async () => {
    const notes = await readAll();
    const next = notes.filter((n) => n.id !== id);
    if (next.length === notes.length) return false;
    await writeAll(next);
    return true;
  });
