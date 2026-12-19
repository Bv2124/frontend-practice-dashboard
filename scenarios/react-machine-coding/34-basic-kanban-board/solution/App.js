/**
 * WHAT:  A basic kanban board: three columns, add, move left/right and delete cards.
 * WHY:   Tests data modelling. A strong answer uses ONE normalised array and derives
 *        the columns, instead of three arrays that must be kept in sync.
 * HOW:
 *   1. cards = [{ id, title, status }] is the single source of truth.
 *   2. Each column renders cards.filter(status === column.id).
 *   3. moveCard changes a card's status with an immutable map.
 *   4. Each Column keeps its own "add card" draft in local state.
 * EDGE CASES: blank titles, first/last column buttons, stable ids after moves.
 */
import { useRef, useState } from "react";
import "./styles.css";

// STEP 1: column order is DATA, so neighbours are just index - 1 and index + 1.
const COLUMNS = [
  { id: "todo", title: "To do" },
  { id: "doing", title: "In progress" },
  { id: "done", title: "Done" },
];

const INITIAL_CARDS = [
  { id: 1, title: "Design the header", status: "todo" },
  { id: 2, title: "Set up routing", status: "doing" },
  { id: 3, title: "Create the repo", status: "done" },
];

// STEP 2: one column. It owns only its own draft text.
// INTERVIEW TIP: local state for local things. Lifting the draft up would
// re-render the whole board on every keystroke for no benefit.
function Column({ column, index, cards, onAdd, onMove, onDelete }) {
  const [draft, setDraft] = useState("");
  const isFirst = index === 0;
  const isLast = index === COLUMNS.length - 1;

  function handleSubmit(event) {
    event.preventDefault();
    const title = draft.trim();
    if (!title) return; // COMMON MISTAKE: allowing blank cards
    onAdd(column.id, title);
    setDraft("");
  }

  return (
    <section className="column" aria-labelledby={`h-${column.id}`}>
      <h2 id={`h-${column.id}`}>
        {column.title} <span className="count">{cards.length}</span>
      </h2>
      {cards.length === 0 && <p className="empty">No cards yet</p>}
      <ul className="cards">
        {cards.map((card) => (
          // COMMON MISTAKE: key={index}. After a move the index changes, the id does not.
          <li key={card.id} className="card">
            <p>{card.title}</p>
            <div className="actions">
              <button
                disabled={isFirst}
                onClick={() => onMove(card.id, COLUMNS[index - 1].id)}
                aria-label={`Move ${card.title} left`}
              >
                &larr;
              </button>
              <button
                disabled={isLast}
                onClick={() => onMove(card.id, COLUMNS[index + 1].id)}
                aria-label={`Move ${card.title} right`}
              >
                &rarr;
              </button>
              <button onClick={() => onDelete(card.id)} aria-label={`Delete ${card.title}`}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
      <form onSubmit={handleSubmit}>
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add a card"
          aria-label={`New card in ${column.title}`}
        />
        <button type="submit">Add</button>
      </form>
    </section>
  );
}

export default function App() {
  // STEP 3: ONE flat array. Analogy: sticky notes with a colour dot. The columns
  // only group the notes by that dot, they do not own them.
  const [cards, setCards] = useState(INITIAL_CARDS);
  const nextId = useRef(INITIAL_CARDS.length + 1);

  // STEP 4: every update returns a NEW array.
  function addCard(status, title) {
    const card = { id: nextId.current++, title, status };
    setCards((list) => [...list, card]);
  }

  function moveCard(id, status) {
    // COMMON MISTAKE: card.status = status (mutation). Spread a copy instead.
    setCards((list) => list.map((c) => (c.id === id ? { ...c, status } : c)));
  }

  function deleteCard(id) {
    setCards((list) => list.filter((c) => c.id !== id));
  }

  return (
    <main>
      <h1>Project board</h1>
      <div className="board">
        {COLUMNS.map((column, index) => (
          <Column
            key={column.id}
            column={column}
            index={index}
            cards={cards.filter((c) => c.status === column.id)}
            onAdd={addCard}
            onMove={moveCard}
            onDelete={deleteCard}
          />
        ))}
      </div>
    </main>
  );
}
