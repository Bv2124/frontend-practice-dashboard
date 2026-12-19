/**
 * WHAT:  Storage for expenses in a local JSON file (data/expenses.json).
 * WHY:   Same pattern as the other projects (read all, change, write back through a queue), so the interesting
 *        parts (money, dates, charts) stay in the logic and UI files.
 * HOW:
 *   1. The first read (no file yet) builds demo data relative to TODAY, so the charts always show recent months.
 *   2. add / delete read the whole file, change the array, and write it back via a temp file.
 *   3. All operations go through one queue so two requests never overwrite each other.
 * EDGE CASES: missing or corrupted file, unknown id on delete.
 */
import { promises as fs } from "node:fs";
import path from "node:path";
import { shiftMonth, todayISO } from "./expense-logic";

const DATA_DIR = path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "expenses.json");

// [months ago, day of month, title, category, dollars]
const DEMO = [
  [0, 1, "Rent", "Rent", 900], [0, 2, "Groceries", "Food", 64.5], [0, 3, "Metro card", "Transport", 30],
  [0, 4, "Cinema", "Fun", 14], [0, 5, "Pharmacy", "Health", 18.75], [0, 6, "Lunch with team", "Food", 22.4],
  [1, 1, "Rent", "Rent", 900], [1, 4, "Groceries", "Food", 80.2], [1, 9, "Taxi", "Transport", 18.9],
  [1, 12, "Concert", "Fun", 55], [1, 18, "Dentist", "Health", 70], [1, 25, "Groceries", "Food", 61.3],
  [2, 1, "Rent", "Rent", 900], [2, 7, "Groceries", "Food", 72.8], [2, 10, "Train ticket", "Transport", 42],
  [2, 21, "Board games", "Fun", 33.99], [3, 1, "Rent", "Rent", 900], [3, 8, "Groceries", "Food", 90.1],
  [3, 15, "Gym", "Health", 25], [3, 20, "Bus pass", "Transport", 35], [4, 1, "Rent", "Rent", 900],
  [4, 11, "Groceries", "Food", 55.45], [4, 19, "Books", "Other", 27.3], [5, 1, "Rent", "Rent", 900],
  [5, 14, "Groceries", "Food", 68.0], [5, 22, "Streaming", "Fun", 12.99],
];

function buildDemo() {
  const thisMonth = todayISO().slice(0, 7);
  return DEMO.map(([ago, day, title, category, dollars], i) => ({
    id: `demo${i + 1}`,
    title,
    category,
    amountCents: Math.round(dollars * 100),
    date: `${shiftMonth(thisMonth, -ago)}-${String(day).padStart(2, "0")}`,
  }));
}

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
    return buildDemo(); // STEP 1: first run
  }
}

async function writeAll(expenses) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(expenses, null, 2), "utf8");
  await fs.rename(tmp, FILE);
}

// Newest first, then by id so the order is stable.
const newestFirst = (a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id);

export const listExpenses = () => exclusive(async () => (await readAll()).sort(newestFirst));

export const addExpense = ({ title, amountCents, category, date }) =>
  exclusive(async () => {
    const expenses = await readAll();
    const expense = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), title, category, amountCents, date };
    expenses.push(expense);
    await writeAll(expenses);
    return expense;
  });

export const deleteExpense = (id) =>
  exclusive(async () => {
    const expenses = await readAll();
    const next = expenses.filter((e) => e.id !== id);
    if (next.length === expenses.length) return false;
    await writeAll(next);
    return true;
  });
