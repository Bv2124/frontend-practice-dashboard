import { useState } from "react";

// STEP 4: "children as a function". Same pattern, different prop name.
export default function Toggle({ children }) {
  const [on, setOn] = useState(false);

  // Functional update: always based on the latest value.
  function toggle() {
    setOn((value) => !value);
  }

  // COMMON MISTAKE: rendering `children` directly. Here it is a function, so call it.
  return children({ on, toggle });
}
