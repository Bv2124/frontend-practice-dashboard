import { useState } from "react";

// Keeps an on/off boolean. The caller decides how it looks.
export default function Toggle({ children }) {
  const [on, setOn] = useState(false);

  // TODO 3: write toggle() that flips `on` using the functional update.
  function toggle() {}

  // TODO 4: children is a FUNCTION here. Call it with { on, toggle } and return its result.
  return null;
}
