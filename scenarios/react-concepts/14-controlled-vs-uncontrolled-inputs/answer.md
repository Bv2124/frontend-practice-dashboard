# Controlled vs uncontrolled inputs

**A controlled input gets its value from React state (`value` + `onChange`); an uncontrolled input keeps its own value in the DOM and React reads it only when needed (ref or `FormData`).** Controlled means React is in charge, uncontrolled means the browser is.

## Analogy
Controlled: a receptionist who writes down every letter you say, and reads it back to you. Uncontrolled: you fill a paper form yourself and hand it in at the end.

## Key points
- Controlled: `const [v, setV] = useState("")` then `<input value={v} onChange={e => setV(e.target.value)} />`. Re-renders on every keystroke.
- Uncontrolled: `<input defaultValue="x" ref={ref} />`, read `ref.current.value`, or `new FormData(form)` on submit. No re-render while typing.
- Use controlled when you need: live validation, formatting or masking, disabling the submit button, depending UI on the value, resetting or setting it from code.
- Use uncontrolled for: simple forms read on submit, very large forms, file inputs (`<input type="file">` is always uncontrolled), integrating non-React code.
- Passing `value` without `onChange` makes the input read-only and React warns.
- Switching from `undefined` to a defined `value` (or the reverse) changes the mode and warns. Initialise state with `""`, not `undefined`.
- Controlled `value` for numbers is still a string (`e.target.value`).
- `defaultValue` only matters on first render. Changing it later does nothing; use `key` to reset an uncontrolled input.
- Form libraries (React Hook Form) register uncontrolled inputs by ref to avoid a render per keystroke.

## What to say in the interview
"A controlled input is driven by state: `value` and `onChange`, React is the source of truth, so I can validate, format and reset easily at the cost of a render per keystroke. An uncontrolled input lets the DOM hold the value and I read it through a ref or `FormData` on submit, which is simpler and cheaper for basic forms. I choose controlled when the UI depends on the value while typing."

## Common mistakes
- `value` with no `onChange` (frozen input).
- `useState()` without an initial value, making the input flip from uncontrolled to controlled.
- Mixing `value` and `defaultValue` on the same input.
- Forgetting `event.preventDefault()` on submit.

## Common follow-up questions
- How do you reset an uncontrolled input? (`form.reset()` or change its `key`.)
- How would you debounce validation for a controlled input?
- Which one is better for accessibility? (Neither by itself, labels and error messages matter.)
