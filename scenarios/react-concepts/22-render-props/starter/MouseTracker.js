import { useState } from "react";

// Tracks the mouse inside its own box and lets the caller render the result.
export default function MouseTracker({ render }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  // TODO 1: update pos from the mouse event.
  // Hint: event.nativeEvent.offsetX / offsetY are relative to the box.
  function handleMove(event) {}

  return (
    <div className="clip" style={{ height: 90 }} onMouseMove={handleMove}>
      {/* TODO 2: call the render prop with the position instead of this text */}
      {pos.x}, {pos.y}
    </div>
  );
}
