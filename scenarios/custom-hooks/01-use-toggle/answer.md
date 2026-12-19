# useToggle

**A custom hook is a plain function whose name starts with `use` and that calls other hooks.** `useToggle` wraps one boolean state and a stable function that flips it, so any component can reuse the logic.

## Analogy
A **light switch**. The wiring (state and flip logic) lives inside the wall. Every room (component) gets its own switch from the same design, and flipping one never turns on the lights in another room.

## Key points
- Each call to `useToggle()` creates **separate state**. Two components using it do not share the value. Hooks share logic, not state.
- Use the functional update `setValue(v => !v)` so the flip is always based on the latest value.
- `useCallback(fn, [])` keeps `toggle` identical across renders, which protects `React.memo` children and `useEffect` dependency lists.
- Guard the optional argument with `typeof next === "boolean"`: `onClick={toggle}` passes a click event, and `!!event` would always be `true`.
- Return an **array** (like `useState`) so the caller can name the values: `const [open, toggleOpen] = useToggle()`.

## What to say in the interview
"I keep one boolean in `useState` and expose a `toggle` built with `useCallback` and a functional update, so it is stable and never stale. I accept an optional boolean so callers can force a value, and I check the type so passing it straight to `onClick` does not break. I return a tuple so consumers can rename the pair, exactly like `useState`."

## Common mistakes
- `setValue(!value)` inside a closure: two calls in one handler both read the old `value`.
- Treating any argument as the next value, so `onClick={toggle}` sets the value to an event object (truthy) and never turns it off.
- Forgetting `useCallback`, so the function is recreated every render and breaks memoisation.
- Believing two components share state because they call the same hook.

## Common follow-up questions
- Why an array and not an object? (Array lets you rename on destructuring; object is better with many return values.)
- Would you add `setTrue` and `setFalse`? (Fine, as extra tuple items or an object API.)
- How do you test a hook? (`renderHook` and `act` from React Testing Library.)
- How would you persist the toggle in `localStorage`? (Next scenario: `useLocalStorage`.)
