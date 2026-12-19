# Missing dependency causing an infinite loop

**An effect that updates state which (directly or via a new object identity) changes its own dependencies will re-run forever.** The usual culprit is an object, array or function created during render and listed as a dependency.

## Analogy
A thermostat that turns on the heater, notices the room is "different" because the heater is on, and turns the heater on again. Each reaction creates the change that triggers the next reaction.

## Key points
- Dependencies are compared with `Object.is`. `{ a: 1 }` created in render is never equal to the previous `{ a: 1 }`.
- Loop in this demo: effect -> async result -> `setItems(newArray)` -> re-render -> new `options` -> effect.
- Fixes, in order of preference: depend on **primitives** (`category`); build the object/array inside the effect; move constants outside the component; memoize with `useMemo` / `useCallback`.
- A **missing dependency array** (`useEffect(() => { setX(...) })`) runs after every render, which is the same loop.
- Setting state to a new array/object every time (even with equal content) always triggers a re-render. Compare first or avoid the state.
- Never "fix" it by removing dependencies or silencing the lint rule. That hides the bug and creates stale closures.
- If the state can be computed from props or other state, compute it during render instead of syncing it in an effect.

## What to say in the interview
"The effect depends on `options`, an object recreated on each render. Each run sets state, re-renders, produces a new object and triggers the effect again. I fix it by depending on the primitive `category` and building the object inside the effect, with a cleanup flag so stale responses are ignored. I keep the dependency array honest instead of silencing the lint rule."

## Common mistakes
- Passing inline objects, arrays or functions as dependencies.
- Using `[]` to stop the loop while the effect reads changing values (stale closure).
- Syncing derived data into state with an effect when a plain calculation would do.

## Common follow-up questions
- How would `useMemo` fix this and why is it second best?
- What does the `react-hooks/exhaustive-deps` rule tell you here?
- How does React protect you from infinite loops? ("Maximum update depth exceeded", only for some patterns.)
