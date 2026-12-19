# useOnlineStatus

**`useOnlineStatus` exposes the browser's connection state as a boolean React value.** It reads `navigator.onLine` once and then follows the `online` and `offline` events on `window`.

## Analogy
It is the **Wi-Fi icon on your phone**. It does not poll all day; it simply changes when the connection changes, and every screen that shows it updates together.

## Key points
- `navigator.onLine` is the current value; `window` fires `online` and `offline` when it flips.
- Initial state is read lazily: `useState(() => navigator.onLine)`, guarded with `typeof navigator !== "undefined"` for SSR. Default to `true` on the server (assume online).
- One `useEffect` with `[]` deps adds both listeners and removes them in the cleanup. The handlers are defined **inside** the effect so the same references are used for add and remove.
- Each component that calls the hook gets its own state, but they all listen to the same window events, so they stay in sync.
- Limitation: `true` only means "there is a network interface". Captive portals, dead routers or a down server still show online. For real reachability, also handle failed requests (or ping a small endpoint).
- Modern alternative: `useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)`. It is the recommended way to subscribe to external sources, avoids tearing and gives a clean server snapshot.
- Hydration: initial `true` on the server and `false` on a client that is offline would mismatch. `useSyncExternalStore` or an effect-based sync avoids this.

## What to say in the interview
"I initialise state from `navigator.onLine`, guarded for the server, and add `online` and `offline` listeners on `window` inside an effect, removing them in the cleanup. I would mention that `onLine` can be true without real connectivity, so failed requests still need handling. In a library I would write it with `useSyncExternalStore`, passing a server snapshot of `true`."

## Common mistakes
- Reading `navigator.onLine` in the render body and never subscribing: the UI goes stale.
- Passing different function objects to `addEventListener` and `removeEventListener`.
- Crashing on the server because `navigator` or `window` is undefined.
- Trusting `onLine === true` as proof that the API is reachable.
- Not testing offline mode in DevTools.

## Common follow-up questions
- How would you build an offline banner and a retry queue?
- How do service workers and the Cache API fit in?
- How would you test the hook (dispatch `new Event("offline")` inside `act`)?
- What is `navigator.connection` and when is it available?
