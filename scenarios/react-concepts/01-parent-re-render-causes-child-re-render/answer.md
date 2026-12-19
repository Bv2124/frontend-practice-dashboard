# Parent re-render causes child re-render

**When a component re-renders, React re-renders all of its children by default, even if their props are identical.** Rendering means "calling the function again"; it is cheap compared to touching the DOM, but it adds up in big trees.

## Analogy
A manager rewrites the weekly plan. By default every team member is asked to re-read it, even the ones whose tasks did not change. You can avoid the noise by giving the plan only to the people who need it (move state down), or by having someone else hand over the team (children).

## Key points
- Trigger: state change, parent re-render, or a context change. Props changing is *not* the trigger; a parent render is.
- A render is not a DOM update. React diffs the output and only touches the DOM if something changed.
- **State colocation**: keep state as close as possible to where it is used. A small `ClickButton` owning the state means only it re-renders.
- **Children as props**: `<ClickCounter><Child /></ClickCounter>`. The `<Child />` element is created by the *owner* (which did not re-render), so React sees the same element object and bails out.
- `React.memo` is the next tool when you cannot restructure (see the React.memo scenario).

## What to say in the interview
"By default a state change re-renders the component and its whole subtree. That is usually fine. If a subtree is expensive I first try to restructure: colocate the state or pass the slow part as `children`. Only then do I reach for `React.memo`, `useMemo` or `useCallback`, and I measure with the Profiler first."

## Common mistakes
- Thinking a re-render means the DOM was rebuilt.
- Wrapping everything in `React.memo` instead of fixing where the state lives.
- Keeping form or toggle state at the top of the app "just in case".

## Common follow-up questions
- Why does the children pattern work? (Same element reference from the owner, so React skips it.)
- How do you spot wasted renders? (Profiler "why did this render", highlight updates.)
- What else triggers a re-render? (Context value change, parent render, `useReducer` / `useState` updates.)
