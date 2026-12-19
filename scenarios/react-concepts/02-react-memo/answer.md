# React.memo

**`React.memo` wraps a component so React skips re-rendering it when its props are shallowly equal to last time.** It only helps if the props really are stable.

## Analogy
A receptionist who gets the same envelope as yesterday says "nothing new" and does not open it. But if you hand over a freshly printed copy every day (new object each render), she opens it every time, even when the words are identical.

## Key points
- `memo` compares each prop with `Object.is`. Primitives compare by value; objects, arrays and functions compare by reference.
- `style={{ ... }}`, `items={[1, 2]}` and `onClick={() => ...}` create a new reference on every parent render, so they defeat `memo`.
- Fix with a module level constant (if it does not depend on anything), `useMemo` (objects/arrays) or `useCallback` (functions).
- `children` is a prop too. `<Memo><span /></Memo>` creates a new element each render and breaks the memo.
- `memo` does not block the component's own state or context updates. It only guards against the *parent* re-rendering it.
- A custom comparator `memo(Comp, (prev, next) => ...)` exists, but it is easy to get wrong. Prefer stable props.
- The check itself costs something. Do not memo cheap components; measure with the Profiler.

## What to say in the interview
"`React.memo` is a shallow props comparison. It skips the render only if all props are referentially equal, so it needs stable props: primitives, constants, or values from `useMemo` and `useCallback`. I use it for expensive subtrees that re-render often with the same props, after profiling, not by default."

## Common mistakes
- Wrapping in `memo` and still passing inline objects, arrays or arrow functions.
- Passing JSX `children` to a memoized component and expecting it to skip.
- Memoizing everything "to be safe" (extra comparison work, harder code).

## Common follow-up questions
- How is `memo` different from `useMemo`? (`memo` memoizes a component render, `useMemo` memoizes a value.)
- Does `memo` help when the component consumes a changing context? (No, context changes bypass it.)
- Will the React Compiler make this unnecessary? (It can add memoization automatically, but understanding the rules still matters.)
