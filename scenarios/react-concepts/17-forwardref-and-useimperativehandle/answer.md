# forwardRef and useImperativeHandle

**`forwardRef` lets a function component receive the `ref` its parent passes.** **`useImperativeHandle` customises the value that ref points to**, so the parent gets a small, safe API instead of the raw DOM node.

## Analogy
A TV remote. The TV (child) has many internal parts, but the remote (ref) only has buttons for volume, channel and power. You decide which buttons exist.

## Key points
- In React 18, `ref` is **not** a normal prop. A function component that gets `ref` without `forwardRef` logs a warning and the ref stays `null`.
- `forwardRef((props, ref) => ...)` gives you the ref as a second argument.
- Without `useImperativeHandle`, you would pass `ref` straight to the `<input>` and the parent gets the full DOM node (can read `.value`, change styles, break your assumptions).
- With it, you keep the real node in a private `useRef` and expose `{ focus, clear, shake }` only.
- The third argument is a dependency array, like `useEffect`. Pass `[]` when the handle only uses refs and stable setters.
- **React 19**: `ref` is a normal prop for function components, so `forwardRef` is no longer needed (`function FancyInput({ ref, ...props })`). `useImperativeHandle` still works the same.
- Prefer props and state for anything declarative. Use imperative handles for focus, scrolling, media playback, triggering animations and measuring.

## What to say in the interview
"Function components cannot take a ref prop in React 18, so I wrap with forwardRef. Inside I keep a private ref to the input and use useImperativeHandle to expose only focus, clear and shake. That keeps the parent decoupled from my DOM structure, so I can change the markup later without breaking callers. In React 19 the ref is a plain prop, but the idea is identical."

## Common mistakes
- Forgetting `forwardRef`, then wondering why `ref.current` is `null`.
- Exposing the raw DOM node when only `focus()` is needed.
- Using imperative calls for things state can do (for example, toggling a modal with a ref method instead of an `open` prop).
- Calling `ref.current.focus()` during render. Refs are set after commit, so use an event handler or an effect.
- Forgetting a dependency in the handle when the methods use changing props.

## Common follow-up questions
- What is the difference between a ref callback and `useRef`?
- How would you forward a ref to a nested component several levels deep?
- How does React 19 change this API?
- How do you test a component that exposes an imperative handle?
