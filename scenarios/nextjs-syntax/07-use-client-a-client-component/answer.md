# 'use client': a client component

**`"use client"` at the top of a file marks it, and everything it imports, as part of the client bundle, so it can use state, effects, event handlers and browser APIs.**
Without it, a file in the `app/` folder is a server component that renders once on the server.

## Analogy
A server component is a **printed menu** (finished, no buttons). A client component is a **tablet at the table**: you can tap it, it remembers your choices (state) and reacts instantly. You only put tablets where you need interaction.

## Key points
- Components in `app/` are server components by default (no JS shipped for them).
- The directive must be the first statement, before any import. Only comments may precede it.
- Use client components for: `useState`, `useEffect`, `onClick`/`onChange`, browser APIs (`window`, `localStorage`), custom hooks that use them.
- Server components can import and render client components, and pass them serialisable props.
- A client component can render server components passed in as `children`.
- You mark the **boundary** once: files imported by a client file are client too, no extra directive needed.
- Keep client components small ("leaves") so most of the page stays on the server.

## Syntax cheat sheet
```tsx
// app/like-button.tsx
"use client";

import { useState } from "react";

export default function LikeButton() {
  const [likes, setLikes] = useState(0);
  return (
    <div>
      <p>Likes: {likes}</p>
      <button onClick={() => setLikes((n) => n + 1)}>Like</button>
    </div>
  );
}
```
Why: the directive tells the bundler "this module runs in the browser", which is the only place state and click handlers can live.

## What to say in the interview
"Server components are the default and ship no JavaScript. When I need interactivity (state, effects, event handlers, browser APIs) I add `"use client"` at the top of that file and keep the client component as small as possible, passing data to it as props from a server component."

## Common mistakes
- Putting an `import` above `"use client"` (the directive is then ignored).
- Adding `"use client"` to every file "just in case" (ships needless JS).
- Using `useState` in a file without the directive.
- Passing a function or class instance from a server to a client component as a prop (not serialisable; use a Server Action).
- Making a client component `async`.

## Common follow-up questions
- Does `"use client"` mean the component is not server-rendered? (No, it is still pre-rendered to HTML, then hydrated.)
- How do you share data between a server component and a client component?
- What is the difference between `"use client"` and `"use server"`?
