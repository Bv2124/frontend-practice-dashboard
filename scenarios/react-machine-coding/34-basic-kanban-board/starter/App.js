import { useRef, useState } from "react";
import "./styles.css";

// Column order is DATA. Neighbours are index - 1 and index + 1.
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

function Column({ column, index, cards, onAdd, onMove, onDelete }) {
  const [draft, setDraft] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    // TODO: trim the draft, ignore it when empty, call onAdd(column.id, title), clear the draft.
  }

  return (
    <section className="column" aria-labelledby={`h-${column.id}`}>
      <h2 id={`h-${column.id}`}>
        {column.title} <span className="count">{cards.length}</span>
      </h2>
      <ul className="cards">
        {cards.map((card) => (
          <li key={card.id} className="card">
            <p>{card.title}</p>
            <div className="actions">
              {/* TODO: call onMove(card.id, COLUMNS[index - 1].id); disable on the first column */}
              <button aria-label={`Move ${card.title} left`}>&larr;</button>
              {/* TODO: call onMove(card.id, COLUMNS[index + 1].id); disable on the last column */}
              <button aria-label={`Move ${card.title} right`}>&rarr;</button>
              {/* TODO: call onDelete(card.id) */}
              <button aria-label={`Delete ${card.title}`}>Delete</button>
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
  const [cards, setCards] = useState(INITIAL_CARDS);
  const nextId = useRef(INITIAL_CARDS.length + 1);

  // TODO: addCard(status, title): append { id: nextId.current++, title, status } immutably.
  function addCard(status, title) {}

  // TODO: moveCard(id, status): map over cards and change the status of the matching one.
  function moveCard(id, status) {}

  // TODO: deleteCard(id): filter it out.
  function deleteCard(id) {}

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
