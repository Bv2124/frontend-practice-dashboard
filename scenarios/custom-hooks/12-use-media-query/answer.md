# useMediaQuery

**`useMediaQuery` turns a CSS media query into a boolean React state.** It reads `window.matchMedia(query).matches` and subscribes to its `change` event so the component re-renders when the answer flips.

## Analogy
It is a **weather app notification**. You tell it which condition you care about ("rain", i.e. the query), it tells you the current answer, and it pings you only when the answer changes. When you uninstall the app (unmount) you must also turn the notification off (remove the listener).

## Key points
- `matchMedia(query)` returns a `MediaQueryList`: `.matches` (boolean) and a `change` event.
- **SSR safety**: `window` and `matchMedia` do not exist on the server. Check `typeof window !== "undefined"` and `typeof window.matchMedia === "function"`, and return a default (`false`).
- Use a **lazy initial state** `useState(() => getMatches(query))` so the first client render is already correct.
- In the effect: create the list, call `setMatches(list.matches)` (the query may have changed), add the listener, return a cleanup that removes the **same** handler.
- Dependency array is `[query]`: a new query means unsubscribe from the old, subscribe to the new.
- The event object has `.matches` too, so the handler can be `(event) => setMatches(event.matches)`.
- Older Safari only has `addListener` / `removeListener`. A small fallback covers it.
- Hydration: with SSR the server says `false` but the client may say `true`, which can mismatch. Either start with `false` and sync in an effect (one extra render) or use `useSyncExternalStore` with a server snapshot.

## What to say in the interview
"I read `matchMedia(query).matches` for the initial value, guarded so it returns `false` when there is no `window`. In an effect keyed on the query I subscribe to the list's `change` event, sync the state once, and remove the listener in the cleanup. For SSR I would accept a default value or use `useSyncExternalStore` with a server snapshot to avoid a hydration mismatch. For pure layout I prefer CSS media queries and only use the hook when JavaScript needs to render different content."

## Common mistakes
- Calling `window.matchMedia` during render without a guard: crashes on the server.
- Using `window.innerWidth` and a resize listener instead: fires constantly and does not understand `prefers-*` queries.
- Forgetting cleanup, or removing a different function than the one added.
- Not re-syncing when `query` changes: stale value until the next event.
- Rendering `useMediaQuery` results into the HTML on the server and getting a hydration warning.

## Common follow-up questions
- How would you expose named breakpoints (`useBreakpoint`)?
- How would you avoid a layout flash on the first paint in SSR?
- What is `useSyncExternalStore` and why is it a better fit?
- How do you test a component that depends on `matchMedia` (it is missing in jsdom)?
