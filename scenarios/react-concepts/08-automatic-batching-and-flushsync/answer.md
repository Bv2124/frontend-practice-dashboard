# Automatic batching and flushSync

**Batching means React groups several state updates into a single re-render.** In React 18 this is automatic everywhere (events, timeouts, promises, native handlers) when you use `createRoot`; `flushSync` opts out for one update.

## Analogy
A waiter who writes down all the orders from a table and walks to the kitchen once, instead of making a trip per dish. `flushSync` is shouting "this one is urgent, go now".

## Key points
- Calling a setter does not render. It schedules a render. The render happens after the current work finishes.
- React 17 batched only inside React event handlers. Updates in `setTimeout`, promises or native listeners rendered once per setter. React 18 batches all of them.
- Batching means one render with all new values, so the UI never shows a half-updated state.
- Because a render has not happened yet, reading the DOM or the state variable right after the setter gives the old value.
- `flushSync(() => setX(...))` renders and commits synchronously before returning. Use it rarely, for example to read the updated layout (scroll to the new item, measure, focus) or with third party code that needs the DOM now.
- `flushSync` can hurt performance (each call is a full render) and must not be called during rendering or lifecycle effects.
- Better alternatives: `useLayoutEffect`, or a ref plus `useEffect` that reacts to the state change.

## What to say in the interview
"React 18 batches updates automatically: any number of setState calls in the same tick produce one render, even in timeouts and promises, which React 17 did not do. That also means the DOM is not updated right after a setter call. If I really need the DOM synchronously I can wrap the update in `flushSync`, but it is an escape hatch because it opts out of batching."

## Common mistakes
- Reading state right after the setter and expecting the new value.
- Using `flushSync` to "fix" a logic bug, or calling it inside an effect.
- Thinking batching also merges identical direct updates (`setA(a + 1)` twice still sets one value, see the functional setState scenario).

## Common follow-up questions
- Does batching apply if the app still uses `ReactDOM.render`? (No, legacy mode keeps the React 17 behaviour.)
- What is the difference between `flushSync` and `useLayoutEffect`?
- How would you scroll to a newly added list item without `flushSync`?
