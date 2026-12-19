/**
 * WHAT:  A headless component that tracks the mouse inside a box and hands the
 *        position to a render prop. Toggle.js does the same for on/off state.
 * WHY:   Render props are the pre-hooks way to share logic. Interviewers use them to
 *        test inversion of control, composition and the hooks comparison.
 * HOW:
 *   1. MouseTracker owns the state ({x, y}) and the mouse handler.
 *   2. It returns a tracking <div> and calls render(pos) inside it.
 *   3. The CALLER decides the markup, so one tracker serves many UIs.
 *   4. Toggle uses "children as a function" (the same idea, other spelling).
 * EDGE CASES: missing render prop (we render nothing), coordinates relative to the box,
 *             inline functions defeating React.memo.
 */
import { useState } from "react";

export default function MouseTracker({ render }) {
  // STEP 1: the logic lives HERE. Analogy: a photo booth that takes the picture.
  const [pos, setPos] = useState({ x: 0, y: 0 });

  // STEP 2: clientX/clientY are relative to the viewport. Subtract the box position
  // to get coordinates INSIDE the box. (event.nativeEvent.offsetX works too, but it is
  // relative to whichever child the pointer is over, so it can jump.)
  function handleMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    setPos({
      x: Math.round(event.clientX - rect.left),
      y: Math.round(event.clientY - rect.top),
    });
  }

  return (
    <div className="clip" style={{ height: 90 }} onMouseMove={handleMove}>
      {/* STEP 3: call the render prop with the state. The caller picks the frame.
          INTERVIEW TIP: guard with `render?.()` so a missing prop does not crash. */}
      {render ? render(pos) : null}
    </div>
  );
}

// The same logic as a hook (no nesting, easier to compose):
//   function useMouse() {
//     const [pos, setPos] = useState({ x: 0, y: 0 });
//     const onMouseMove = (e) => { const r = e.currentTarget.getBoundingClientRect();
//       setPos({ x: Math.round(e.clientX - r.left), y: Math.round(e.clientY - r.top) }); };
//     return [pos, onMouseMove];
//   }
