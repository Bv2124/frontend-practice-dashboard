# useForm

**`useForm` centralises the repetitive parts of forms: values, validation, touched state and submit handling.** It is a tiny, generic version of what Formik or react-hook-form do.

## Analogy
It is a **receptionist with a checklist**. Visitors (inputs) hand over details, the receptionist notes them (`values`), only complains about a missing item after you have actually looked at that field (`touched`), and refuses to forward the form (`onSubmit`) until the checklist passes.

## Key points
- State: `values`, `touched`, `isSubmitting`. **`errors` is derived** (`validate(values)`) instead of stored, so it cannot go stale or out of sync.
- A single `handleChange` uses `event.target.name`. Read `checked` for checkboxes and `value` for everything else. Update immutably: `{ ...prev, [name]: next }` with the functional form.
- `touched` is set on blur, so you do not shout "required!" at a user who has not typed yet. On submit, mark all fields touched.
- `handleSubmit`: `preventDefault`, touch all, bail out if invalid, otherwise `setIsSubmitting(true)`, `await onSubmit(values)`, and `finally { setIsSubmitting(false) }`.
- Ignore a second submit while `isSubmitting` is true (use a ref, so rapid double clicks are caught before state re-renders).
- Controlled inputs re-render the form on every keystroke. Fine for small forms. Libraries like react-hook-form use uncontrolled inputs and refs to avoid this.
- Stable handlers: `useCallback` is optional here but helps memoised children.
- Validation can later be swapped for a schema (zod) because `validate` is just a function from values to errors.

## What to say in the interview
"I keep `values`, `touched` and `isSubmitting` in state and derive `errors` by calling the `validate` function, so there is a single source of truth. One `handleChange` reads `name` and handles checkboxes. Blur marks a field touched so errors only appear after interaction, and submit touches everything first. `handleSubmit` prevents the default, stops if there are errors, then awaits `onSubmit` inside try/finally. For big forms I would use react-hook-form to avoid re-rendering on each keystroke."

## Common mistakes
- Storing `errors` in state and forgetting to recompute it after a change.
- A separate `onChange` per field instead of one generic handler.
- Using `event.target.value` for checkboxes (it is the string `"on"`); use `checked`.
- Forgetting `event.preventDefault()`, so the page reloads on submit.
- Not resetting `isSubmitting` when `onSubmit` throws, leaving the button disabled forever.
- Mutating the `values` object (`values[name] = value`) so React does not re-render.
- Showing all errors immediately, before the user typed anything.

## Common follow-up questions
- How do you do async validation (unique username) without spamming the server?
- How would you add `setFieldValue`, `setFieldError` and server-side errors?
- Controlled vs uncontrolled inputs: which one scales and why?
- How would you integrate zod through a resolver?
