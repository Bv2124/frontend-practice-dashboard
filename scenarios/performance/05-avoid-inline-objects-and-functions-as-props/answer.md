# Avoid inline objects and functions as props

**In JavaScript, `{} !== {}` and `(() => {}) !== (() => {})`.** An object or function written inline in a component is a brand new value on every render, so `React.memo` (which compares props with `Object.is`) sees a "changed" prop and re-renders the child.

## Analogy
Two **identical photocopies** of the same document are still two different sheets of paper. `memo` checks whether you handed over the *same sheet*, not whether the words match.

## Key points
- `memo` is only as good as the **reference stability** of the props.
- Pick the lightest fix:
  1. **Constant outside the component** for a value that never changes (`const BADGE_STYLE = {...}`). Zero cost.
  2. **`useMemo`** for an object or array derived from state or props. The dependency array lists the primitives it is built from.
  3. **`useCallback`** for functions passed to memoised children or used as effect dependencies.
  4. Or pass **primitives** instead of an object (`sortBy` and `dir` as two props).
- Use functional state updates (`setSaved(n => n + 1)`) so callbacks do not depend on state and stay stable.
- Every `useMemo`/`useCallback` has a cost (a dependency comparison and memory). Use them where a memoised child, a context value or an effect dependency actually needs a stable reference, not everywhere.
- Related: `children` JSX, inline `style`, inline arrays (`options={[1,2]}`) and context `value={{...}}` have the same problem.
- Alternatives: move the state down into the child, or lift expensive parts out and pass them as `children`.
- The React Compiler can memoise these automatically, but you must still understand the rule.

## What to say in the interview
"`memo` compares props shallowly with `Object.is`, so an inline object or arrow function defeats it because it is a new reference every render. For a static value I hoist it to module scope, for derived data I use `useMemo`, and for handlers I use `useCallback` with a functional state update so it has no dependencies. I only do this where a memoised child or effect depends on the reference, and I confirm with the Profiler."

## Common mistakes
- Adding `memo` to a child and leaving an inline `onClick={() => ...}` in the parent.
- Adding `useCallback` but putting a changing value (such as `saved`) in the dependency list, so it changes anyway.
- `useMemo` with an empty array when the object really depends on state (stale data).
- Wrapping every value in `useMemo` "just in case" (more code and more work, no gain).
- Forgetting that `style={{...}}` on a DOM element (`div`) is fine: DOM elements are not memoised components.

## Common follow-up questions
- When is `useMemo` for a cheap object a waste?
- How does a context provider `value={{ a, b }}` cause re-renders of every consumer?
- How would you pass a stable callback that needs the latest state without re-creating it (a ref, or `useEffectEvent`)?
- Can you give an example where moving state down is better than `memo`?
