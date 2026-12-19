/**
 * WHAT:  An expense tracker. Add expenses with validation, list them newest first,
 *        filter by category, see the total and a per category breakdown with bars.
 *        Data is saved in localStorage.
 * WHY:   Machine coding rounds love it: a form, a list, derived data, a reducer and
 *        persistence in one small app. It shows whether you keep a single source of truth.
 * HOW:
 *   1. `expenses` is the only real data, managed by a reducer (add and delete).
 *   2. The form is controlled. On submit we validate, then dispatch "add".
 *   3. The visible list, the total, the breakdown and the bar widths are DERIVED during render.
 *   4. Money is stored as integer cents and formatted only when displayed.
 *   5. Lazy initial state loads from localStorage once; an effect saves on every change.
 * EDGE CASES: blank title, amount <= 0, empty list, filter with no results,
 *             zero grand total (no division by zero), corrupt storage.
 */
import { useEffect, useReducer, useState } from "react";
import {
  CATEGORIES,
  formatMoney,
  loadExpenses,
  sortExpenses,
  toCents,
  totalCents,
  totalsByCategory,
  validate,
} from "./expenseUtils";
import "./styles.css";

const STORAGE_KEY = "expenses-v1";

// Today as YYYY-MM-DD (the format of <input type="date">).
const today = () => new Date().toISOString().slice(0, 10);

// STEP 1: the reducer. It is pure and returns NEW arrays.
// COMMON MISTAKE: state.push(expense); return state; React sees the same array and skips the render.
function reducer(state, action) {
  switch (action.type) {
    case "add":
      return [action.expense, ...state]; // newest at the front
    case "delete":
      return state.filter((e) => e.id !== action.id);
    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }
}

export default function App() {
  // STEP 2: lazy initial state. loadExpenses(STORAGE_KEY) runs ONCE, not on every render.
  const [expenses, dispatch] = useReducer(reducer, STORAGE_KEY, loadExpenses);
  const [filter, setFilter] = useState("All");

  // Form state. Strings stay strings until we validate and convert them.
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [date, setDate] = useState(today());
  const [errors, setErrors] = useState({});

  // STEP 3: persist whenever the list changes. One effect = one place that saves.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    } catch {
      // Storage full or blocked: the app keeps working, it just will not persist.
    }
  }, [expenses]);

  // STEP 4: everything below is DERIVED. No useState, no useEffect, so it cannot get stale.
  // Analogy: the shoebox of receipts is the truth, the total is just you adding them up.
  const visible = sortExpenses(filter === "All" ? expenses : expenses.filter((e) => e.category === filter));
  const visibleTotal = totalCents(visible);
  const byCategory = totalsByCategory(expenses);
  const grandTotal = totalCents(expenses);

  // STEP 5: submit. Validate first, add only when there are no errors.
  function handleSubmit(event) {
    event.preventDefault();
    const found = validate(title, amount);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }
    dispatch({
      type: "add",
      expense: {
        id: crypto.randomUUID(), // a stable id, so the list key survives deletes and sorting
        title: title.trim(),
        amountCents: toCents(amount),
        category,
        date,
      },
    });
    // Reset only what the user types each time. Keeping category and date saves clicks.
    setTitle("");
    setAmount("");
    setErrors({});
  }

  return (
    <main className="card">
      <h1>Expense tracker</h1>

      <form onSubmit={handleSubmit} noValidate>
        <div className="field full">
          <label htmlFor="title">Title</label>
          <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} aria-invalid={Boolean(errors.title)} aria-describedby="title-error" />
          <span id="title-error" className="error" role="alert">{errors.title}</span>
        </div>
        <div className="field">
          <label htmlFor="amount">Amount</label>
          <input id="amount" type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} aria-invalid={Boolean(errors.amount)} aria-describedby="amount-error" />
          <span id="amount-error" className="error" role="alert">{errors.amount}</span>
        </div>
        <label>
          Category
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Date
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <div className="full">
          <button type="submit" className="primary">Add expense</button>
        </div>
      </form>

      <div className="toolbar">
        <label>
          Filter
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option>All</option>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <span className="total">Total: {formatMoney(visibleTotal)}</span>
      </div>

      {visible.length === 0 && <p className="empty">No expenses yet.</p>}
      <ul className="list">
        {visible.map((e) => (
          // COMMON MISTAKE: key={index}. Rows are deleted and re-sorted, so use the id.
          <li key={e.id} className="item">
            <span>
              {e.title}
              <small>{e.category} - {e.date}</small>
            </span>
            <span className="amount">{formatMoney(e.amountCents)}</span>
            <button aria-label={`Delete ${e.title}`} onClick={() => dispatch({ type: "delete", id: e.id })}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      <h2>By category</h2>
      <div className="bars">
        {Object.entries(byCategory).map(([name, cents]) => {
          // INTERVIEW TIP: guard the division. With no expenses grandTotal is 0 and 0 / 0 is NaN.
          const share = grandTotal === 0 ? 0 : (cents / grandTotal) * 100;
          return (
            <div key={name} className="bar-row">
              <span>{name}</span>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: `${share}%` }} />
              </div>
              <span>{formatMoney(cents)}</span>
            </div>
          );
        })}
      </div>
    </main>
  );
}
