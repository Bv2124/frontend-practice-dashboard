# usePrevious

**`usePrevious` remembers the value a variable had in the previous render, using a ref that is updated after each render.** It lets you compare "before" and "after" (for arrows, animations, change detection) without extra state.

## Analogy
A **rear view mirror**. While you look at the road (current value), the mirror shows what was just behind you (previous value). You update the mirror position only after you moved on.

## Key points
- `useRef` keeps data between renders **without** causing re-renders when written.
- The hook returns `ref.current` **during render**, then the effect updates the ref **after** render. That order is the whole trick.
- With no dependency array the effect runs after every render, so `ref.current` always holds the value from the render that just finished.
- First render returns `undefined`, because nothing came before.
- If another state change re-renders the component while `value` is unchanged, previous equals current. It is "previous render", not "previous distinct value".
- Never write refs during render in concurrent React; do it in an effect.

## What to say in the interview
"I store the value in a ref and update it inside a `useEffect` that runs after every render. The hook returns `ref.current` before that effect runs, so during a render it still holds the value from the render before. A ref is right here because changing it must not trigger another render."

## Common mistakes
- Using `useState` for the previous value: updating it causes an extra render (or an infinite loop).
- Writing `ref.current = value` in the render body (a side effect during render, unsafe with concurrent rendering).
- Expecting "last different value". After an unrelated re-render the previous value equals the current one.
- Forgetting that the first render returns `undefined`, and then calling a method on it.

## Common follow-up questions
- How would you keep only the last **different** value? (Update the ref only when `value !== ref.current`, or compare in the effect.)
- Why not `useEffect` + `useState`? (Extra render and one render of lag.)
- How would you generalise to the last N values? (Ref holding an array.)
- Where is it used in real code? (Trend arrows, diffing props, detecting direction of change, animations.)
