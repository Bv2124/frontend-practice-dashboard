# Hydration mismatch

**Hydration is React attaching event handlers and state to HTML that was already rendered on the server; a mismatch means the first client render produced different output than the server HTML.** React expects them to be identical, because it reuses the existing DOM instead of rebuilding it.

## Analogy
A flat-pack wardrobe delivered pre-assembled (server HTML). The installer (React) checks the assembled wardrobe against the instruction booklet (client render) and just tightens the screws. If the wardrobe has a different shelf layout than the booklet, the installer cannot just tighten, so they take it apart and rebuild it.

## How it works
```mermaid
sequenceDiagram
  participant S as Server
  participant B as Browser
  participant R as React (client)
  S->>S: render components to HTML (time = 10:41:07)
  S->>B: send HTML (user sees content immediately)
  B->>R: load JS bundle
  R->>R: first client render (time = 10:41:08)
  R->>B: compare with existing DOM
  alt same output
    R->>B: attach handlers (hydrated)
  else different output
    R->>B: warn and re-render on the client (slow, may flash)
  end
```

## Key points
- The rule: the **first client render must produce exactly the same markup as the server render** for the same props and state. After hydration, anything may change.
- Common causes:

| Cause | Why it differs | Fix |
|---|---|---|
| `Date.now()`, `new Date()` | Different instant on server and client | Render the time in an effect after mount |
| `Math.random()`, `crypto.randomUUID()` | Different value each run | `useId()` for ids, or generate in an effect |
| `window`, `document`, `localStorage`, `matchMedia` | Do not exist on the server | Read them in `useEffect`, or `useSyncExternalStore` with a server snapshot |
| Locale and time zone formatting (`toLocaleString`) | Server locale and zone differ from the user's | Format on the client, or pass a fixed locale and `timeZone` |
| Invalid HTML nesting (`<div>` inside `<p>`, `<a>` inside `<a>`, `<form>` inside `<form>`) | The browser parser repairs the HTML before React sees it | Fix the markup |
| Browser extensions or CDN HTML minifiers changing the DOM | DOM modified before hydration | `suppressHydrationWarning` on the touched element, or disable the injection |
| Conditional rendering by `typeof window !== "undefined"` | Branches differ between environments | Use the mounted-flag pattern |
| Stale cached HTML after a deploy | HTML and JS from different versions | Cache correctly, version assets |

## Example and fixes
Broken:

```jsx
function Clock() {
  return <p>Now: {new Date().toLocaleTimeString()}</p>; // server and client differ
}
```

**Fix 1: render after mount** (most common). Server and first client render both show the placeholder, then an effect fills in the real value.

```jsx
function Clock() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return <p>Now: {now ? now.toLocaleTimeString() : "--:--:--"}</p>;
}
```

**Fix 2: `useSyncExternalStore`** for browser-only data, with an explicit server snapshot.

```jsx
function useOnline() {
  return useSyncExternalStore(
    (cb) => { window.addEventListener("online", cb); window.addEventListener("offline", cb);
              return () => { window.removeEventListener("online", cb); window.removeEventListener("offline", cb); }; },
    () => navigator.onLine,   // client snapshot
    () => true                // server snapshot: used for SSR and the hydration render
  );
}
```

**Fix 3: `suppressHydrationWarning`** for a single, unavoidable text difference (a timestamp). It only silences ONE level of text and attribute differences; it does not fix anything else.

```jsx
<time suppressHydrationWarning>{new Date().toISOString()}</time>
```

**Fix 4: skip SSR for the component** (framework feature). In Next.js use `dynamic(() => import("./Chart"), { ssr: false })` from a Client Component. Use it for widgets that cannot render on the server, but it removes them from the initial HTML.

**Ids**: use `useId()` instead of counters or random values, because it is consistent across server and client.

**localStorage example**: the server cannot read it, so initialise with a default and sync in an effect.

```jsx
function Greeting() {
  const [name, setName] = useState("guest");
  useEffect(() => { setName(localStorage.getItem("name") ?? "guest"); }, []);
  return <h1>Hello {name}</h1>;
}
```

## Consequences
- React logs an error. In **React 18 and 19**, a text or structure mismatch makes React discard the server HTML up to the nearest Suspense boundary (or the whole root) and **re-render on the client**. You lose the SSR benefit, and users can see a flash or layout shift.
- Attribute mismatches usually only warn: React does **not** patch the attribute, so the DOM can silently keep the server value and be out of sync with your component. Treat every hydration warning as a real bug.
- In development the message names the differing text or attribute. Production builds say less, so reproduce locally.

## What to say in the interview
"Hydration reuses the server HTML, so the first client render must produce the same markup as the server. Mismatches come from values that differ per environment: time, randomness, window or localStorage, locale, and invalid HTML nesting. I fix them by making the first render deterministic, and then updating after mount in an effect, using useSyncExternalStore with a server snapshot, or useId for ids. suppressHydrationWarning is a last resort for a single text node like a timestamp. A mismatch makes React fall back to a client render, so it costs performance and can cause flicker."

## Common mistakes
- Branching on `typeof window !== "undefined"` inside render (different markup per environment).
- Reading `localStorage` directly in `useState(() => localStorage.getItem(...))` during SSR.
- Using `suppressHydrationWarning` everywhere to hide real problems.
- Formatting dates with the user's locale on the server (the server locale and zone differ).
- Nesting block elements inside `<p>` and blaming React.

## Common follow-up questions
- How would you implement dark mode with no flash and no mismatch?
- Why does an extension (translation, password manager) sometimes cause mismatches?
- How does React 18 selective hydration with Suspense affect this?
- How do you detect a mismatch in tests (for example with `renderToString` and `hydrateRoot`)?
