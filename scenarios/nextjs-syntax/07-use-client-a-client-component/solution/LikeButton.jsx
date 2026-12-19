/**
 * WHAT:  A like button with its own state, which makes it a CLIENT component.
 * WHY:   Interviewers ask "server vs client component?" all the time. The key fact: components are
 *        server components by default, and `"use client"` opts a file into the browser.
 * HOW:
 *   1. Put "use client" as the first statement of the file.
 *   2. Now you may use hooks (useState) and event handlers (onClick).
 *   3. Keep the client part small; leave data fetching to server components.
 * EDGE CASES: without the directive, useState / onClick fail at build time in a real Next.js app.
 */

// STEP 1: the directive. It must be the first STATEMENT (these comments above it are fine).
// COMMON MISTAKE: putting an `import` before it, or writing it in the middle of the file.
"use client";

import { useState } from "react";

export default function LikeButton() {
  // STEP 2: state only works in client components.
  // INTERVIEW TIP: the file with "use client" and everything it imports become part of the JS bundle sent to the browser.
  const [likes, setLikes] = useState(0);

  // STEP 3: event handlers also need a client component (a server component has no browser to click in).
  return (
    <div>
      <p>Likes: {likes}</p>
      <button onClick={() => setLikes((n) => n + 1)}>Like</button>
    </div>
  );
}
