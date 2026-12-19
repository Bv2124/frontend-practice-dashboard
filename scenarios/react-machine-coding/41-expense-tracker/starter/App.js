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

function reducer(state, action) {
  switch (action.type) {
    // TODO: "add": return a NEW array with action.expense at the FRONT.
    // TODO: "delete": return a NEW array without the expense whose id is action.id.
    default:
      return state;
  }
}

export default function App() {
  // TODO: lazy initial state: useReducer(reducer, STORAGE_KEY, loadExpenses)
  const [expenses, dispatch] = useReducer(reducer, []);
  const [filter, setFilter] = useState("All");

  // Form state.
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [date, setDate] = useState(today());
  const [errors, setErrors] = useState({});

  // TODO: save `expenses` to localStorage (JSON) whenever it changes. Wrap in try/catch.

  // TODO: derive these from `expenses` and `filter` (do NOT put them in state):
  const visible = expenses; // filtered by category, sorted newest first
  const visibleTotal = 0; // total of the visible expenses
  const byCategory = {}; // totals per category of ALL expenses
  const grandTotal = 0; // total of ALL expenses (for the bar widths)

  function handleSubmit(event) {
    event.preventDefault();
    // TODO: validate(title, amount). If there are errors, store them with setErrors and stop.
    // TODO: dispatch({ type: "add", expense: { id: crypto.randomUUID(), title: title.trim(), amountCents: toCents(amount), category, date } })
    // TODO: clear the title, the amount and the errors (keep category and date).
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
          <li key={e.id} className="item">
            <span>
              {e.title}
              <small>{e.category} - {e.date}</small>
            </span>
            <span className="amount">{formatMoney(e.amountCents)}</span>
            {/* TODO: dispatch({ type: "delete", id: e.id }) on click */}
            <button aria-label={`Delete ${e.title}`}>Delete</button>
          </li>
        ))}
      </ul>

      <h2>By category</h2>
      <div className="bars">
        {/* TODO: one row per category in byCategory: name, a bar with width = share of grandTotal, and the amount */}
        {Object.entries(byCategory).map(([name, cents]) => (
          <div key={name} className="bar-row">
            <span>{name}</span>
            <div className="bar-track"><div className="bar-fill" style={{ width: "0%" }} /></div>
            <span>{formatMoney(cents)}</span>
          </div>
        ))}
      </div>
    </main>
  );
}
