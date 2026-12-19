# useRef vs useState

**`useState` holds data that React should show; changing it triggers a re-render. `useRef` holds a mutable value that React ignores; changing `ref.current` does not re-render.** Both survive between renders.

## Analogy
State is the scoreboard everyone in the stadium watches: when the score changes the display updates. A ref is the referee's private notebook: you can write in it any time, but the crowd does not see it until the referee tells them.

## Key points
| | `useState` | `useRef` |
|---|---|---|
| Survives re-renders | yes | yes |
| Update triggers render | **yes** | **no** |
| Value to read | snapshot of the render | `ref.current` is always latest |
| Use for | UI data | timer ids, DOM nodes, previous values, "latest value" for callbacks, flags |

- A plain variable (`let id`) is re-created each render and loses its value.
- `useRef(initial)` returns the same `{ current }` object every render.
- DOM access: `<input ref={inputRef} />` then `inputRef.current.focus()`. `current` is `null` until mounted.
- Do not read or write `ref.current` during render (it makes rendering impure). Use effects and event handlers. The render counters in these demos are a teaching shortcut.
- Because refs do not notify React, never use a ref for data that must appear in the UI.

## What to say in the interview
"If a value affects what is rendered I use state, because updating it must re-render. If I just need to remember something between renders without re-rendering, like a timer id, a DOM node or the previous value, I use a ref. A plain variable would reset on every render, and putting such a value in state causes pointless renders."

## Common mistakes
- Displaying `ref.current` and expecting the UI to update.
- Storing an interval id in state, or in a normal variable.
- Using `ref.current` in the dependency array and expecting effects to re-run when it changes.
- Reading refs during render and getting inconsistent results.

## Common follow-up questions
- How would you write `usePrevious(value)`? (Update the ref in an effect, return the ref's old value.)
- What is `forwardRef` for? (Passing a ref through a component to a DOM node, see that scenario.)
- Can state be mutated like a ref? (No, always use the setter.)
