// Pure helper functions for the expense tracker (no React in here).

export const CATEGORIES = ["Food", "Transport", "Bills", "Fun", "Other"];

// Shown on the very first visit, when nothing is stored yet. Amounts are integer CENTS.
export const SAMPLE_EXPENSES = [
  { id: "s1", title: "Groceries", amountCents: 5430, category: "Food", date: "2025-03-02" },
  { id: "s2", title: "Metro card", amountCents: 3000, category: "Transport", date: "2025-03-03" },
  { id: "s3", title: "Internet", amountCents: 4500, category: "Bills", date: "2025-03-05" },
  { id: "s4", title: "Cinema", amountCents: 1800, category: "Fun", date: "2025-03-06" },
];

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

// TODO: turn cents into a display string, for example 1250 -> "$12.50".
export function formatMoney(cents) {
  return String(cents);
}

// TODO: turn the text from the amount input into integer cents.
// "12.5" -> 1250, "0.1" -> 10, "" -> NaN, "abc" -> NaN. Use Math.round to avoid float errors.
export function toCents(text) {
  return NaN;
}

// TODO: return { title: "...", amount: "..." } with a message for every invalid field,
// or an empty object when the input is valid. Title: not blank. Amount: a number above 0.
export function validate(title, amountText) {
  return {};
}

// TODO: newest date first; for the same date the one added EARLIER in the array stays first
// (new expenses are put at the front). Return a NEW array, never sort the original.
export function sortExpenses(expenses) {
  return expenses;
}

// TODO: sum of amountCents for a list of expenses.
export function totalCents(expenses) {
  return 0;
}

// TODO: return an object like { Food: 5430, Bills: 4500 } with the total per category.
export function totalsByCategory(expenses) {
  return {};
}

// TODO: read the saved list from localStorage under `key`.
// Return SAMPLE_EXPENSES when nothing is stored; return [] for corrupt or wrong shaped data.
export function loadExpenses(key) {
  return SAMPLE_EXPENSES;
}
