# Hydration and why mismatch errors happen

**Hydration is the step where React attaches event handlers and state to HTML that the server already rendered, by running the components again in the browser and reusing the existing DOM.** A mismatch error means the browser's first render produced different output than the server did.

## Analogy
Server rendered HTML is a **printed flat pack furniture picture**. Hydration is the assembly: React follows the instructions (components) and expects every part to fit the picture already on the wall. If the instructions in the browser produce a different piece (a different time, a random number), the parts do not match and React has to throw the picture away and rebuild.

## Key points
- Flow: the server renders HTML, the browser shows it right away (fast first paint), then JavaScript loads and React **hydrates**.
- During hydration React compares what it would render with the existing DOM. If they differ you get a warning or error, a possible visual flicker, and React may fall back to client rendering that part (slower, may lose state).
- The rule: **the first client render must equal the server render.** Everything that is only known in the browser must be applied **after** hydration, in `useEffect`.
- Common causes:
  - `Date.now()`, `new Date()` formatting, timezones and locales (the server and the user are in different zones).
  - `Math.random()`, `crypto.randomUUID()` or other random ids in render. Use `useId` for ids.
  - `typeof window !== "undefined"` branches, `window.innerWidth`, `matchMedia`, `localStorage`, `navigator.language` in render.
  - Invalid HTML nesting (`<div>` in `<p>`, `<a>` in `<a>`, `<tr>` without `<tbody>`), because the browser's parser rewrites the HTML before React sees it.
  - Browser extensions that edit the DOM (translators, password managers), and CDN or proxies that rewrite HTML.
  - Different data on server and client (for example cached versus fresh).
- Fix options, in order of preference:
  1. Render the same thing first, then update in `useEffect` after mount.
  2. Render the browser dependent part only on the client (`next/dynamic` with `ssr: false` inside a Client Component).
  3. `suppressHydrationWarning` on a single element for unavoidable text differences such as a timestamp. It is shallow (one level) and only hides the warning.
- Server Components never hydrate. Only Client Components do, and they are also rendered on the server for the first load.

## Before (mismatch)

```tsx
"use client";

export function Greeting() {
  // Differs between server and browser: time, localStorage, random.
  const hour = new Date().getHours();
  const saved = typeof window !== "undefined" ? localStorage.getItem("name") : null;
  return (
    <p>
      {hour < 12 ? "Good morning" : "Good afternoon"}, {saved ?? "guest"} ({Math.random().toFixed(2)})
    </p>
  );
}
```

## After (stable first render, update after mount)

```tsx
"use client";

import { useEffect, useState } from "react";

export function Greeting() {
  // Same initial state on the server and in the first browser render.
  const [info, setInfo] = useState<{ greeting: string; name: string } | null>(null);

  useEffect(() => {
    // Runs only in the browser, after hydration. Safe to use browser only values.
    const hour = new Date().getHours();
    setInfo({
      greeting: hour < 12 ? "Good morning" : "Good afternoon",
      name: localStorage.getItem("name") ?? "guest",
    });
  }, []);

  // The server and the first client render both show this neutral text.
  if (!info) return <p>Hello</p>;
  return <p>{info.greeting}, {info.name}</p>;
}
```

Alternative for a value that must differ but is harmless:

```tsx
<time dateTime={iso} suppressHydrationWarning>{new Date(iso).toLocaleString()}</time>
```

## Timeline

```mermaid
sequenceDiagram
  participant S as Server
  participant B as Browser
  S->>B: HTML (rendered with server values)
  B->>B: show HTML immediately
  B->>B: load JS, render again (client values)
  B->>B: compare with DOM
  Note over B: equal: attach events. Different: mismatch error
```

## What to say in the interview
"Hydration reuses server rendered HTML and attaches React to it. React renders the component again in the browser and expects the same output. Mismatches come from values that differ between server and client: time, randomness, `window` or `localStorage` checks, locale, invalid HTML nesting or extensions. I fix it by making the first render deterministic and moving browser only values into `useEffect` or a client only component, and I use `suppressHydrationWarning` only for tiny unavoidable differences such as a timestamp."

## Common mistakes
- Branching on `typeof window` during render, which makes the two renders differ.
- Putting `suppressHydrationWarning` on a large tree to silence errors.
- Using `Math.random()` for ids instead of `useId`.
- Invalid HTML nesting.
- Reading `localStorage` in `useState` initial value (a lazy initializer still runs during hydration).
- Assuming `"use client"` means "browser only": client components are still rendered on the server first.

## Common follow-up questions
- How do you avoid a theme flash with a dark mode stored in localStorage? (an inline script before hydration plus `suppressHydrationWarning` on `<html>`)
- How does `useSyncExternalStore` handle `getServerSnapshot`?
- What did React 18 selective hydration with Suspense change?
- How do you format dates consistently? (explicit locale and timezone, or format on the client after mount)
