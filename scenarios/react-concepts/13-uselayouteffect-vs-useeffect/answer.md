# useLayoutEffect vs useEffect

**`useLayoutEffect` runs synchronously after React updates the DOM but before the browser paints; `useEffect` runs after the paint.** Use the layout version only when you must read or change the DOM before the user sees the frame.

## Analogy
A stage crew rearranging the set. `useLayoutEffect` is fixing the set while the curtain is still closed. `useEffect` is fixing it after the curtain opened: the audience may see the wrong set for a moment.

## Key points
- Commit order: render -> DOM mutations -> `useLayoutEffect` (+ cleanup of the previous one) -> browser paint -> `useEffect`.
- A state update inside `useLayoutEffect` triggers a synchronous re-render before paint. The user only sees the final result.
- Typical uses: measuring (`getBoundingClientRect`) and positioning (tooltips, popovers, auto-sizing textareas), restoring scroll position, synchronously reading layout.
- It blocks painting: slow code in it delays the frame and hurts responsiveness.
- It does not run on the server. In React 18 SSR you get a warning; people use a `useIsomorphicLayoutEffect` or move the logic. (Removed in React 19.)
- Default to `useEffect` for data fetching, subscriptions, logging, anything not visual.
- `useEffect` is not guaranteed to run after paint: for updates caused by discrete user events React 18 may flush it earlier. Only layout effects guarantee "before paint".
- Alternatives: pure CSS positioning, a callback ref, or computing layout without an extra render.

## What to say in the interview
"Both run after the DOM is updated. `useLayoutEffect` runs synchronously before the browser paints, so I use it to measure and then adjust layout without a visible flicker, like positioning a tooltip. `useEffect` runs after the paint and is the right default because layout effects block rendering. I avoid layout effects on the server because they do nothing there and warn."

## Common mistakes
- Using `useLayoutEffect` for data fetching or subscriptions.
- Doing expensive work in it and freezing the UI.
- Believing `useEffect` always runs after paint.
- Measuring during render (the DOM does not exist yet).

## Common follow-up questions
- What is the cost of the second render and how can CSS avoid it?
- How do you handle `useLayoutEffect` in a Next.js (SSR) app?
- What is the difference between `useLayoutEffect` and `flushSync`?
