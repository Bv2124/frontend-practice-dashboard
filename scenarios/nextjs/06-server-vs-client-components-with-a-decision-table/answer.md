# Server vs client components with a decision table

**In the App Router every component is a Server Component by default: it renders on the server, sends no JavaScript for itself, and can read data directly.** A Client Component (a file starting with `"use client"`) also ships its JavaScript to the browser so it can use state, effects and browser APIs.

## Analogy
A **restaurant**. The kitchen (server) cooks and plates the food using ingredients customers never see (databases, secrets). Only the plated dish arrives at the table. The little interactive items, a pepper grinder you twist or a call bell (client components), must physically sit on the table, so you ship those.

## Key points
- **Server Components**: render only on the server, can be `async`, can `await` a database or `fetch`, keep secrets and big libraries out of the bundle. No `useState`, `useEffect`, event handlers or browser APIs.
- **Client Components**: need `"use client"` at the top. They are still **pre-rendered on the server** to HTML, then **hydrated** in the browser to become interactive.
- `"use client"` defines a **boundary**: the file and all of its imports become part of the client bundle.
- Props from server to client must be **serializable** (strings, numbers, plain objects, arrays, Dates, Promises, Server Actions). Functions and class instances are not.
- A Client Component cannot `import` a Server Component, but it can **receive one as `children` or a prop**, because the server already rendered it.
- Push `"use client"` to the **leaves** (a button, an input), keep layouts and pages on the server.
- `server-only` and `client-only` packages make the build fail if a module is imported on the wrong side.

## Decision table
| Need | Server Component | Client Component |
|---|---|---|
| Fetch data from a database or API | yes (`await` in the component) | no, use a library or props |
| Use secrets, tokens, env variables | yes | never (only `NEXT_PUBLIC_*` are exposed) |
| Keep large dependencies out of the bundle | yes | no |
| `useState`, `useReducer` | no | yes |
| `useEffect`, `useLayoutEffect` | no | yes |
| `onClick`, `onChange` and other handlers | no | yes |
| Browser APIs (`window`, `localStorage`) | no | yes |
| React Context provider or consumer | no | yes |
| Custom hooks that use state or effects | no | yes |
| Better SEO, first paint, no JS cost | yes | less so |

## The six cases
| Case | Choice | Why |
|---|---|---|
| Product page reading the database | Server | direct data access, no client JS |
| Like button with `useState` | Client | state and click handler |
| Search box filtering while typing | Client (input) inside a Server page | needs `onChange`; the list can stay server rendered or be filtered via the URL |
| Uses `window.innerWidth` | Client | browser API |
| Heavy Markdown renderer | Server | the library never reaches the browser |
| Theme provider with Context | Client | Context requires a Client Component; wrap `children` so pages stay server rendered |

## Composition example
```tsx
// app/products/page.tsx  (Server Component, async, no directive)
import { db } from "@/lib/db";
import LikeButton from "./LikeButton";

export default async function Page() {
  const products = await db.product.findMany(); // runs on the server only
  return (
    <ul>
      {products.map((p) => (
        <li key={p.id}>
          {p.name} <LikeButton initial={p.likes} /> {/* serializable prop */}
        </li>
      ))}
    </ul>
  );
}
```
```tsx
// app/products/LikeButton.tsx  (Client Component, smallest possible leaf)
"use client";
import { useState } from "react";

export default function LikeButton({ initial }: { initial: number }) {
  const [likes, setLikes] = useState(initial);
  return <button onClick={() => setLikes(likes + 1)}>{likes} likes</button>;
}
```
```tsx
// app/providers.tsx: a client provider that still renders server children
"use client";
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  /* context value + state here */
  return <>{children}</>;
}
```

## What to say in the interview
"Server Components are the default. They render on the server, can read data directly and add no JavaScript to the bundle. I add `use client` only to the smallest piece that needs state, effects, handlers or browser APIs, because that directive makes the file and its imports part of the client bundle. Client Components are still pre-rendered to HTML and then hydrated. I compose them by passing Server Components as `children` and by passing only serializable props across the boundary."

## Common mistakes
- Putting `"use client"` at the top of a layout or page "to make errors go away", which ships the whole tree to the browser.
- Importing a Server Component into a Client Component (it silently becomes a Client Component).
- Passing a function or class instance as a prop from server to client.
- Believing Client Components are not rendered on the server.
- Reading `process.env.SECRET` in a Client Component, where it is `undefined` or, worse, leaked via a `NEXT_PUBLIC_` name.
- Fetching in `useEffect` data that a Server Component could have fetched.

## Common follow-up questions
- What is hydration, and what is a hydration mismatch?
- How does `children` composition keep a provider from forcing everything below it to be client code?
- How do Server Actions fit in? (functions marked `"use server"` that a Client Component can call)
- What is the `server-only` package for?
