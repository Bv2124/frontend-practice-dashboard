/**
 * WHAT:  A hand-written virtualised list. 10,000 rows exist as data, but only
 *        the ~25 rows near the viewport exist in the DOM.
 * WHY:   Interviewers ask this to see if you understand WHY long lists are slow
 *        (too many DOM nodes) and the maths behind libraries like react-window.
 * HOW:
 *   1. Outer "viewport" box: fixed height, overflow auto, onScroll -> scrollTop state.
 *   2. Inner "spacer" box: height = count * rowHeight, so the scrollbar is real.
 *   3. From scrollTop work out the first and last visible index (fixed row height).
 *   4. Add overscan rows, clamp to the list bounds, slice the data.
 *   5. Render the slice with position:absolute; top = index * rowHeight.
 * EDGE CASES: top of list (negative start), bottom of list (end > length),
 *             empty list, scrolling to a row programmatically.
 * COMPLEXITY: render work is O(visible rows) instead of O(total rows).
 */
import { useRef, useState } from "react";
import "./styles.css";

const TOTAL = 10000;
const ROW_HEIGHT = 40; // px, every row is the same height (that makes the maths easy)
const VIEWPORT_HEIGHT = 400; // px, height of the scrolling box
const OVERSCAN = 5; // extra rows above and below the visible area

// The data. Built once at module level, not on every render.
const ROWS = Array.from({ length: TOTAL }, (_, i) => ({
  id: i + 1,
  label: `Row #${i + 1}`,
}));

// A cheap row component. Keep rows light: virtualisation cuts the COUNT of rows,
// not the cost of each row.
function Row({ row, top }) {
  return (
    <div className="item" style={{ top }}>
      <span>{row.label}</span>
      <span className="badge">{top}px</span>
    </div>
  );
}

function VirtualList({ items, rowHeight, height, overscan, listRef }) {
  // STEP 1: the only state we need is how far the box has scrolled.
  // Analogy: the train window only needs to know where the train is.
  const [scrollTop, setScrollTop] = useState(0);

  // STEP 2: first and last visible index, using the fixed row height.
  // floor -> the row that is partly visible at the top still counts.
  // ceil  -> the row that is partly visible at the bottom still counts.
  const firstVisible = Math.floor(scrollTop / rowHeight);
  const lastVisible = Math.ceil((scrollTop + height) / rowHeight);

  // STEP 3: add overscan and clamp to the real bounds.
  // COMMON MISTAKE: skipping the clamp gives negative indexes at the top and
  // undefined rows at the bottom.
  const start = Math.max(0, firstVisible - overscan);
  const end = Math.min(items.length, lastVisible + overscan);

  // STEP 4: slice the data. This is the whole trick: render ~25, not 10,000.
  const visible = items.slice(start, end);

  console.log(`1. rendering rows ${start + 1} to ${end} (${visible.length} nodes)`);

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
        {/* STEP 5: the spacer is as tall as the full list, so the scrollbar is real. */}
        <div className="spacer" style={{ height: items.length * rowHeight }}>
          {visible.map((row, offset) => (
            // INTERVIEW TIP: key = stable id, not the slice index. The slice index
            // changes while scrolling and would remount every row.
            <Row key={row.id} row={row} top={(start + offset) * rowHeight} />
          ))}
        </div>
      </div>
    </>
  );
}

export default function App() {
  const listRef = useRef(null);

  // Bonus: jump programmatically. Setting scrollTop fires onScroll, which
  // updates the state, which renders the right slice.
  function jumpTo(index) {
    if (listRef.current) listRef.current.scrollTop = (index - 1) * ROW_HEIGHT;
  }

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
