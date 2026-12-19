# useWindowSize

**`useWindowSize` subscribes to the browser `resize` event and returns the current width and height as state.** Any component that calls it re-renders when the window changes, so layout logic can live in JavaScript.

## Analogy
A **tailor with a tape measure** who re-measures you every time you move. You do not call him, he watches you (`resize` listener) and tells the shop (component) the new size.

## Key points
- State `{ width, height }`, read from `window.innerWidth` and `window.innerHeight`.
- `useEffect(..., [])` adds one `resize` listener when the component mounts and removes it on unmount.
- **SSR safe**: `window` does not exist on the server. Use `typeof window !== "undefined"` and start from `0`, then call the handler once in the effect to sync.
- Every component calling the hook has its **own** state and listener. Hooks share logic, not state.
- `resize` can fire dozens of times per second while dragging. Throttle it or use `matchMedia` if you only need breakpoints.
- Setting state to an object with the same numbers still re-renders (new object). For breakpoints only, derive a boolean to avoid needless renders.

## What to say in the interview
"I keep `{ width, height }` in state, initialised safely for SSR. In an effect with an empty dependency array I add a `resize` listener that reads `window.innerWidth` and `innerHeight`, call it once to sync, and remove the listener in the cleanup. For performance I would throttle updates, or use `matchMedia` when only breakpoints matter."

## Common mistakes
- Reading `window` directly in `useState(window.innerWidth)` in an SSR app: it crashes on the server.
- Forgetting the cleanup, which leaks one listener per mount.
- Passing a **new** function to `removeEventListener` (it must be the same reference you added).
- Listing `width` in the dependency array, so the listener is re-attached on every resize.
- Doing heavy work inside the resize handler without throttling.

## Common follow-up questions
- Make it SSR safe? (Guard `window`, initial `0`, sync in an effect, or `useSyncExternalStore` with a server snapshot.)
- Throttle it? (Combine with the `useThrottle` idea from this category.)
- `matchMedia` vs resize listener? (`matchMedia` fires only when a breakpoint is crossed.)
- Element size instead of window size? (`ResizeObserver`.)
