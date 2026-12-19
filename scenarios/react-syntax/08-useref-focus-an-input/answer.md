# useRef: focus an input

**`useRef` returns a box (`{ current }`) that React keeps between renders and never re-renders for.** Use it to reach a DOM element (focus, scroll, measure) or to keep a mutable value that does not belong on screen.

## Analogy
State is the **scoreboard** everyone watches: change it and the crowd reacts. A ref is a **sticky note in your pocket**: you can read and change it any time, but nobody in the stadium notices.

## Key points
- `useRef(initial)` gives the **same object** on every render; only `.current` changes.
- `<input ref={myRef} />` fills `myRef.current` with the DOM node after mount.
- Changing `.current` does **not** trigger a re-render. State setters do.
- Read and write refs in event handlers and effects, not during render.
- Good for: focus, scroll, text selection, timer ids, the previous value, "is mounted" flags.
- If the value should appear on screen, it belongs in state.

## What to say in the interview
"I use a ref when I need the DOM node directly, like focusing an input, or an instance value that must survive renders without causing one, like a timeout id. If a change should update the UI, that is state, not a ref."

## Common mistakes
- Using a ref for something that should be shown (the UI never updates).
- Reading `ref.current` during the first render (it is still `null`).
- Calling `.focus()` in the component body instead of an effect or handler.
- Using `document.getElementById` instead of a ref.

## Syntax cheat sheet
```jsx
const inputRef = useRef(null);       // DOM ref
const clicks = useRef(0);            // mutable value, no re-render

<input ref={inputRef} />

useEffect(() => { inputRef.current.focus(); }, []);   // focus on mount

function handleFocus() {
  clicks.current += 1;               // no re-render
  inputRef.current.focus();
}
```
Why: `ref={...}` connects the box to the node, and `.current` is the escape hatch to read or change it without re-rendering.

## Common follow-up questions
- What is `forwardRef` for, and what changed in React 19? (ref can be a normal prop)
- How would you store the previous value of a prop with `useRef`?
- Controlled vs uncontrolled input: where does a ref fit?
