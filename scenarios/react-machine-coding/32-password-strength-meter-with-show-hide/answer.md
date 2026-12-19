# Password strength meter with show/hide

**A strength meter is derived state: the password is the only source of truth, and score, label and checklist are calculated from it on every render.** The show/hide button flips the input `type`.

## Analogy
Think of a **security checklist at a door**. You do not store "how secure the door is" anywhere. You simply tick the boxes each time you look: lock, bolt, chain, alarm, camera.

## Key points
- State: `password` and `visible`. Nothing else.
- `evaluate(password)` is a pure function returning rules with `passed` booleans. Tiny to unit test.
- `score = rules.filter(r => r.passed).length`. Calculating it in render is cheap, so no `useMemo` is needed.
- Look up label and colour in an array indexed by score instead of nested ternaries.
- Toggle: `type={visible ? "text" : "password"}`. The value stays because the same input element is reused.
- Keep `type="button"` on the toggle so it does not submit a surrounding form.
- A11y: a real `<label htmlFor>`, `aria-pressed` on the toggle, and an `aria-live` region for the label.
- Real world: counting rules is weak (`Password1!` scores 5). Use a library such as zxcvbn, check against breached lists, and prefer length.

## What to say in the interview
"I keep only the password and a visibility flag in state, because the score and checklist can be derived. A pure `evaluate` function returns the rule results, the score is the count of passes, and a lookup table maps it to a label and colour. The toggle swaps the input type and exposes `aria-pressed`. I would mention that rule counting is a UX hint, not real security, and in production I would use zxcvbn."

## Common mistakes
- Storing `strength` in state and syncing it with `useEffect` (extra render, can go out of sync).
- Forgetting `type="button"` so the toggle submits the form.
- Using regexes with the `g` flag and `.test()` (they keep `lastIndex` between calls).
- Colour as the only indicator. Always include the text label.

## Common follow-up questions
- Why not store the score in state?
- How would you wire this into a form library?
- How do you test `evaluate`?
- What would a better strength estimator look like?
