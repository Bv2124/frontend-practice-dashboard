"use client";
/**
 * WHAT:  The Kanban board page: three columns, add / rename / delete cards, drag cards between columns.
 * WHY:   Classic "build it live" task. It tests state shape, derived data, drag and drop events,
 *        optimistic updates with rollback, and keyboard accessibility.
 * HOW:
 *   1. Load { columns, cards } once. Keep ONE flat `cards` array in state; each column is derived with filter().
 *   2. Moving a card updates the UI immediately (optimistic) using the shared pure moveCard() function.
 *   3. Then PATCH the server. If it fails, put the previous cards back (rollback) and show the error.
 *   4. Drag and drop uses the native HTML5 events. Buttons "left" and "right" do the same move for keyboard users.
 * EDGE CASES: server failure (rollback), dropping on an empty column, dropping a card on itself, empty title.
 */
import { useEffect, useState } from "react";
import { moveCard } from "../lib/board-logic";

export default function Page() {
  const [columns, setColumns] = useState([]);
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [drafts, setDrafts] = useState({}); // one "new card" text box per column: { todo: "...", doing: "..." }
  const [dragId, setDragId] = useState(null); // which card is being dragged
  const [overColumn, setOverColumn] = useState(null); // which column is highlighted as a drop target

  // STEP 1: load once on mount.
  useEffect(() => {
    fetch("/api/cards")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("Could not load the board"))))
      .then((data) => {
        setColumns(data.columns);
        setCards(data.cards);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // One helper so every call handles errors the same way.
  async function call(url, options) {
    const res = await fetch(url, { headers: { "Content-Type": "application/json" }, ...options });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || "Request failed");
    }
    return res.status === 204 ? null : res.json();
  }

  async function addCard(event, column) {
    event.preventDefault();
    const title = (drafts[column] ?? "").trim();
    if (!title) return;
    try {
      setError("");
      const card = await call("/api/cards", { method: "POST", body: JSON.stringify({ title, column }) });
      setCards((list) => [...list, card]); // COMMON MISTAKE: never push into state, build a new array
      setDrafts((d) => ({ ...d, [column]: "" }));
    } catch (err) {
      setError(err.message);
    }
  }

  // STEP 2 and 3: optimistic move with rollback.
  async function move(id, column, index) {
    const previous = cards; // INTERVIEW TIP: keeping the old array makes rollback a one-liner.
    const next = moveCard(cards, id, column, index);
    if (next === previous) return;
    setCards(next); // the card jumps right away, no waiting for the network
    try {
      setError("");
      await call(`/api/cards/${id}`, { method: "PATCH", body: JSON.stringify({ column, index }) });
    } catch (err) {
      setCards(previous); // the server said no: undo
      setError(`Move failed and was undone: ${err.message}`);
    }
  }

  async function rename(card) {
    const title = window.prompt("Rename card", card.title);
    if (!title || !title.trim() || title.trim() === card.title) return;
    try {
      setError("");
      const updated = await call(`/api/cards/${card.id}`, { method: "PATCH", body: JSON.stringify({ title }) });
      setCards((list) => list.map((c) => (c.id === card.id ? updated : c)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function remove(card) {
    const previous = cards;
    setCards((list) => list.filter((c) => c.id !== card.id));
    try {
      setError("");
      await call(`/api/cards/${card.id}`, { method: "DELETE" });
    } catch (err) {
      setCards(previous);
      setError(err.message);
    }
  }

  // STEP 4: drag and drop. The drop handler needs the target column and the index inside it.
  function handleDrop(event, column, beforeCardId) {
    event.preventDefault();
    event.stopPropagation(); // a card inside a column must not also trigger the column's own drop
    setOverColumn(null);
    if (!dragId || dragId === beforeCardId) return;
    const without = cards.filter((c) => c.id !== dragId && c.column === column);
    const index = beforeCardId ? without.findIndex((c) => c.id === beforeCardId) : without.length;
    move(dragId, column, index);
    setDragId(null);
  }

  if (loading) return <main className="board-page"><p className="muted">Loading...</p></main>;

  return (
    <main className="board-page">
      <h1>Kanban Board</h1>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="board">
        {columns.map((column, columnIndex) => {
          const columnCards = cards.filter((c) => c.column === column.id); // derived, never stored twice
          return (
            <section
              key={column.id}
              className={`column${overColumn === column.id ? " over" : ""}`}
              aria-label={column.title}
              onDragOver={(e) => {
                e.preventDefault(); // COMMON MISTAKE: without this the browser never allows a drop
                setOverColumn(column.id);
              }}
              onDragLeave={() => setOverColumn(null)}
              onDrop={(e) => handleDrop(e, column.id, null)}
            >
              <h2>
                {column.title} <span className="count">{columnCards.length}</span>
              </h2>
              {columnCards.length === 0 && <p className="muted small">Drop a card here</p>}
              <ul>
                {columnCards.map((card) => (
                  <li
                    key={card.id}
                    className={`card${dragId === card.id ? " dragging" : ""}`}
                    draggable
                    onDragStart={() => setDragId(card.id)}
                    onDragEnd={() => {
                      setDragId(null);
                      setOverColumn(null);
                    }}
                    onDrop={(e) => handleDrop(e, column.id, card.id)}
                  >
                    <span className="title">{card.title}</span>
                    <span className="actions">
                      <button className="icon" disabled={columnIndex === 0} onClick={() => move(card.id, columns[columnIndex - 1].id)} aria-label={`Move "${card.title}" left`}>
                        &larr;
                      </button>
                      <button className="icon" disabled={columnIndex === columns.length - 1} onClick={() => move(card.id, columns[columnIndex + 1].id)} aria-label={`Move "${card.title}" right`}>
                        &rarr;
                      </button>
                      <button className="icon" onClick={() => rename(card)} aria-label={`Rename "${card.title}"`}>
                        Edit
                      </button>
                      <button className="icon danger" onClick={() => remove(card)} aria-label={`Delete "${card.title}"`}>
                        &times;
                      </button>
                    </span>
                  </li>
                ))}
              </ul>
              <form onSubmit={(e) => addCard(e, column.id)}>
                <input
                  type="text"
                  value={drafts[column.id] ?? ""}
                  onChange={(e) => setDrafts((d) => ({ ...d, [column.id]: e.target.value }))}
                  placeholder="Add a card"
                  aria-label={`New card in ${column.title}`}
                />
                <button type="submit">Add</button>
              </form>
            </section>
          );
        })}
      </div>
    </main>
  );
}
