import { useRef, useState } from "react";
import "./styles.css";

const TOTAL = 10000;
const ROW_HEIGHT = 40; // px, every row has the same height
const VIEWPORT_HEIGHT = 400; // px, height of the scrolling box
const OVERSCAN = 5; // extra rows above and below the visible area

const ROWS = Array.from({ length: TOTAL }, (_, i) => ({
  id: i + 1,
  label: `Row #${i + 1}`,
}));

function Row({ row, top }) {
  return (
    <div className="item" style={{ top }}>
      <span>{row.label}</span>
      <span className="badge">{top}px</span>
    </div>
  );
}

function VirtualList({ items, rowHeight, height, overscan, listRef }) {
  const [scrollTop, setScrollTop] = useState(0);

  // TODO: compute the first and last visible index from scrollTop.
  // Hint: first = Math.floor(scrollTop / rowHeight), last = Math.ceil((scrollTop + height) / rowHeight)

  // TODO: add the overscan and clamp to [0, items.length].
  // Right now we only render the first 20 rows so the page does not freeze.
  const start = 0;
  const end = Math.min(items.length, 20);
  const visible = items.slice(start, end);

  return (
    <>
      <p className="muted">
        Rendering <strong>{visible.length}</strong> of {items.length.toLocaleString()} rows
      </p>
      <div
        ref={listRef}
        className="viewport"
        style={{ height }}
        onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
      >
        {/* TODO: the spacer must be items.length * rowHeight tall so the scrollbar is real. */}
        <div className="spacer" style={{ height: 800 }}>
          {visible.map((row, offset) => (
            // TODO: top should be the real index * rowHeight, and the key must stay the row id.
            <Row key={row.id} row={row} top={offset * rowHeight} />
          ))}
        </div>
      </div>
    </>
  );
}

export default function App() {
  const listRef = useRef(null);

  // TODO (bonus): scroll the box so that row `index` is at the top.
  function jumpTo(index) {}

  return (
    <main className="card">
      <h1>Virtualised list</h1>
      <VirtualList
        items={ROWS}
        rowHeight={ROW_HEIGHT}
        height={VIEWPORT_HEIGHT}
        overscan={OVERSCAN}
        listRef={listRef}
      />
      <div className="row">
        <button onClick={() => jumpTo(1)}>Top</button>
        <button onClick={() => jumpTo(5000)}>Jump to row 5,000</button>
        <button onClick={() => jumpTo(TOTAL)}>Bottom</button>
      </div>
    </main>
  );
}
