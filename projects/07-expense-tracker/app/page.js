"use client";
/**
 * WHAT:  The expense tracker page: month picker, total, add-expense form, expense list, and two SVG charts.
 * WHY:   Tests forms with validation, money handling, derived data, and drawing charts by hand.
 * HOW:
 *   1. `month` ("YYYY-MM") is the only filter. Changing it refetches /api/expenses?month=...
 *   2. The API returns the month's expenses, a summary (by category) and the last 6 monthly totals.
 *   3. The page only DISPLAYS those numbers. All maths lives in lib/expense-logic.js (shared with the server).
 *   4. BarChart and DonutChart (components/charts.js) turn the numbers into SVG.
 * EDGE CASES: a month with no expenses, request failure, invalid form input, stale responses (AbortController).
 */
import { useEffect, useState } from "react";
import { BarChart, DonutChart } from "../components/charts";
import { CATEGORIES, fromCents, shiftMonth, todayISO } from "../lib/expense-logic";

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const monthLabel = (m) => `${MONTH_NAMES[Number(m.slice(5, 7)) - 1]} ${m.slice(0, 4)}`;

export default function Page() {
  const [month, setMonth] = useState(() => todayISO().slice(0, 7));
  const [data, setData] = useState(null); // { expenses, summary, months }
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [form, setForm] = useState({ title: "", amount: "", category: CATEGORIES[0], date: todayISO() });
  const [formError, setFormError] = useState("");

  // STEP 1: refetch when the month changes (or after add / delete). Cleanup aborts stale requests.
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    fetch(`/api/expenses?month=${month}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("Could not load expenses"))))
      .then((json) => {
        setData(json);
        setError("");
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(err.message);
        setLoading(false);
      });
    return () => controller.abort();
  }, [month, reloadKey]);

  async function addExpense(event) {
    event.preventDefault();
    // Client side checks give instant feedback. The server checks again (never trust the browser).
    if (!form.title.trim()) return setFormError("Title is required");
    if (!(Number(form.amount) > 0)) return setFormError("Amount must be greater than 0");
    setFormError("");
    const res = await fetch("/api/expenses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, amount: Number(form.amount) }),
    });
    if (!res.ok) return setFormError((await res.json().catch(() => ({}))).error || "Could not save");
    setForm({ ...form, title: "", amount: "" });
    setMonth(form.date.slice(0, 7)); // jump to the month of the new expense so the user sees it
    setReloadKey((k) => k + 1);
  }

  async function remove(expense) {
    const res = await fetch(`/api/expenses/${expense.id}`, { method: "DELETE" });
    if (!res.ok) return setError("Could not delete");
    setReloadKey((k) => k + 1);
  }

  const summary = data?.summary;
  // STEP 3/4: shape the API numbers for the chart components. Highlight the selected month.
  const barData = (data?.months ?? []).map((m) => ({ label: MONTH_NAMES[Number(m.month.slice(5, 7)) - 1], value: m.total, highlight: m.month === month }));
  const donutData = (summary?.byCategory ?? []).map((c) => ({ label: c.category, value: c.total }));

  return (
    <main>
      <h1>Expense Tracker</h1>

      <div className="month-bar">
        <button onClick={() => setMonth(shiftMonth(month, -1))} aria-label="Previous month">&larr;</button>
        <strong>{monthLabel(month)}</strong>
        <button onClick={() => setMonth(shiftMonth(month, 1))} aria-label="Next month">&rarr;</button>
        <span className="total">Total: <strong>{fromCents(summary?.total ?? 0)}</strong></span>
      </div>

      {error && <p className="error" role="alert">{error}</p>}

      <form onSubmit={addExpense} className="add">
        <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="What did you buy?" aria-label="Title" />
        <input type="number" min="0" step="0.01" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="Amount" aria-label="Amount" />
        <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} aria-label="Category">
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} aria-label="Date" />
        <button type="submit">Add</button>
      </form>
      {formError && <p className="error" role="alert">{formError}</p>}

      {loading && !data && <p className="muted">Loading...</p>}

      {data && (
        <>
          <div className="charts">
            <div>
              <h2>Last 6 months</h2>
              <BarChart data={barData} label="Total spent per month for the last six months" />
            </div>
            <div>
              <h2>By category</h2>
              {donutData.length > 0 ? <DonutChart data={donutData} label={`Spending by category in ${monthLabel(month)}`} /> : <p className="muted">No spending to chart.</p>}
            </div>
          </div>

          <h2>Expenses ({data.expenses.length})</h2>
          {data.expenses.length === 0 && <p className="muted">No expenses in {monthLabel(month)}. Add one above.</p>}
          <ul className="list">
            {data.expenses.map((e) => (
              <li key={e.id}>
                <span className="date">{e.date}</span>
                <span className="grow">{e.title} <span className="tag">{e.category}</span></span>
                <strong>{fromCents(e.amountCents)}</strong>
                <button className="link" onClick={() => remove(e)} aria-label={`Delete ${e.title}`}>Delete</button>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}
