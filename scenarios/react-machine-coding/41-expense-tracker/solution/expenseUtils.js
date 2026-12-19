/**
 * WHAT:  Pure helper functions for the expense tracker: money conversion and formatting,
 *        validation, sorting, totals and safe loading from localStorage.
 * WHY:   Keeping logic out of components makes it easy to read, test and reuse.
 *        Interviewers like seeing money stored as integer cents.
 * HOW:
 *   1. Amounts are integer cents everywhere. We convert text to cents once, on input.
 *   2. We only turn cents into "$12.50" at the very last moment (formatMoney).
 *   3. validate returns an errors object, which is empty when everything is fine.
 *   4. Totals are always computed from the list. Nothing derived is ever stored.
 * EDGE CASES: blank title, amount 0 / negative / empty / not a number, corrupt storage,
 *             storage with items of the wrong shape.
 */

export const CATEGORIES = ["Food", "Transport", "Bills", "Fun", "Other"];

// Shown on the very first visit, when nothing is stored yet. Amounts are integer CENTS.
export const SAMPLE_EXPENSES = [
  { id: "s1", title: "Groceries", amountCents: 5430, category: "Food", date: "2025-03-02" },
  { id: "s2", title: "Metro card", amountCents: 3000, category: "Transport", date: "2025-03-03" },
  { id: "s3", title: "Internet", amountCents: 4500, category: "Bills", date: "2025-03-05" },
  { id: "s4", title: "Cinema", amountCents: 1800, category: "Fun", date: "2025-03-06" },
];

// STEP 1: one formatter, created once. Intl handles symbols, commas and decimals.
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function formatMoney(cents) {
  // INTERVIEW TIP: divide by 100 only here, at display time.
  return money.format(cents / 100);
}

// STEP 2: text from the input -> integer cents.
// COMMON MISTAKE: Number("") is 0, so an empty field would look like a valid amount.
export function toCents(text) {
  if (String(text).trim() === "") return NaN;
  const value = Number(text);
  if (!Number.isFinite(value)) return NaN;
  // Math.round fixes float noise: 1.005 * 100 = 100.49999999999999 and 0.1 * 3 style slips.
  // Analogy: counting pennies instead of fractions of a dollar.
  return Math.round(value * 100);
}

// STEP 3: validation returns { field: message }. Empty object = valid.
export function validate(title, amountText) {
  const errors = {};
  if (title.trim() === "") errors.title = "Title is required";

  const cents = toCents(amountText);
  if (Number.isNaN(cents) || cents <= 0) errors.amount = "Enter an amount greater than 0";
  return errors;
}

// STEP 4: sort a COPY, newest date first. ISO dates (YYYY-MM-DD) sort correctly as text.
// Array.prototype.sort is stable, so equal dates keep their order (new items are added at the front).
// COMMON MISTAKE: expenses.sort(...) mutates the state array.
export function sortExpenses(expenses) {
  return [...expenses].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function totalCents(expenses) {
  return expenses.reduce((sum, e) => sum + e.amountCents, 0);
}

// STEP 5: group and add up in one pass. { Food: 5430, Bills: 4500, ... }
export function totalsByCategory(expenses) {
  return expenses.reduce((totals, e) => {
    totals[e.category] = (totals[e.category] || 0) + e.amountCents;
    return totals;
  }, {});
}

// Does this value look like an expense we saved? Old versions or other code could have written anything.
function isExpense(value) {
  return (
    value !== null &&
    typeof value === "object" &&
    typeof value.id === "string" &&
    typeof value.title === "string" &&
    Number.isInteger(value.amountCents) &&
    CATEGORIES.includes(value.category) &&
    typeof value.date === "string"
  );
}

// STEP 6: safe load. Used as the init function of useReducer (lazy initial state).
export function loadExpenses(key) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return SAMPLE_EXPENSES; // first visit
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isExpense) : [];
  } catch {
    return []; // invalid JSON or storage blocked: start empty rather than crash
  }
}
