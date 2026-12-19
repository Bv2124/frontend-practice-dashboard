/**
 * WHAT:  Pure helpers for money and dates: dollars <-> cents, month maths and the summary used by the charts.
 * WHY:   Money bugs (0.1 + 0.2) and date bugs (time zones, month ends) are classic interview traps.
 *        Keeping the maths in pure functions makes it easy to explain and to test.
 * HOW:
 *   1. Store money as INTEGER CENTS. Convert at the edges only (toCents on input, fromCents on display).
 *   2. Dates are plain "YYYY-MM-DD" strings. A month is "YYYY-MM". String comparison and startsWith work on them.
 *   3. summarize() groups the expenses of one month by category and by day, and adds up the totals.
 *   4. monthlyTotals() gives the totals of the last N months, for the bar chart.
 * EDGE CASES: no expenses (all zeros), amounts like 19.99 (float errors), invalid dates like 2026-02-31.
 * COMPLEXITY: O(n) for one pass over the expenses.
 */
export const CATEGORIES = ["Food", "Transport", "Rent", "Fun", "Health", "Other"];

// STEP 1: 19.99 * 100 is 1998.9999999999998 in JavaScript. Math.round fixes it.
// COMMON MISTAKE: storing 19.99 as a float and adding many of them. Errors pile up.
export const toCents = (dollars) => Math.round(Number(dollars) * 100);
export const fromCents = (cents) => (cents / 100).toFixed(2);

export function isValidDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  // Round trip: 2026-02-31 becomes 2026-03-03, which is not the same string, so it is rejected.
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

export const isValidMonth = (value) => typeof value === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(value);

// Local "today" as YYYY-MM-DD. (toISOString would give the UTC date, which can be yesterday or tomorrow.)
export function todayISO(now = new Date()) {
  const p = (n) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}`;
}

// "2026-01" + (-1) = "2025-12". Month maths without Date objects.
export function shiftMonth(month, delta) {
  const [y, m] = month.split("-").map(Number);
  const index = y * 12 + (m - 1) + delta;
  return `${Math.floor(index / 12)}-${String((index % 12) + 1).padStart(2, "0")}`;
}

// STEP 3: totals for ONE month.
export function summarize(expenses, month) {
  const inMonth = expenses.filter((e) => e.date.startsWith(month));
  const byCategory = new Map();
  const byDay = new Map();
  let total = 0;
  for (const e of inMonth) {
    total += e.amountCents;
    byCategory.set(e.category, (byCategory.get(e.category) ?? 0) + e.amountCents);
    const day = Number(e.date.slice(8, 10));
    byDay.set(day, (byDay.get(day) ?? 0) + e.amountCents);
  }
  return {
    total,
    count: inMonth.length,
    byCategory: CATEGORIES.filter((c) => byCategory.has(c)).map((category) => ({ category, total: byCategory.get(category) })),
    byDay: [...byDay.entries()].sort((a, b) => a[0] - b[0]).map(([day, dayTotal]) => ({ day, total: dayTotal })),
  };
}

// STEP 4: the last `count` months ending at `month`, oldest first, zeros included.
export function monthlyTotals(expenses, month, count = 6) {
  const result = [];
  for (let i = count - 1; i >= 0; i--) {
    const m = shiftMonth(month, -i);
    result.push({ month: m, total: expenses.filter((e) => e.date.startsWith(m)).reduce((sum, e) => sum + e.amountCents, 0) });
  }
  return result;
}
