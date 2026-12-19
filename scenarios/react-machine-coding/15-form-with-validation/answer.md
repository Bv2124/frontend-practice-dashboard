# Form with validation

**A validated form is a controlled form plus a pure `validate(values)` function.** Errors are derived from the values on every render, and a `touched` flag decides when to show them.

## Analogy
Think of a **passport control desk**. The officer (`validate`) checks the documents the same way every time. But the officer only speaks up when you reach the desk (blur or submit), not while you are still filling in the paperwork in the queue.

## Key points
- Values live in one state object; a single `onChange` uses `event.target.name` to update the right key (`{ ...values, [name]: value }`).
- Checkboxes use `checked`, not `value`.
- `validate` is pure: values in, errors object out. Easy to unit test.
- **Derive** errors in render instead of storing them in state, so there is no stale error after a value changes.
- Show an error when `touched[field] || submitted`. Mark touched in `onBlur`.
- Submit: `preventDefault`, set `submitted`, bail out if there are errors.
- Accessibility: `<label htmlFor>`, `aria-invalid`, `aria-describedby` pointing at the error, and `role="alert"` so it is announced.

## What to say in the interview
"I keep the values in one object and write a pure validate function. Errors are computed during render, so they never go stale. I track touched fields so users are not shown errors before they interact, and submit marks everything as touched. For accessibility I use labels, aria-invalid and role alert on messages. In a real app I would reach for react-hook-form with zod to cut the boilerplate, and I would still re-validate on the server."

## Common mistakes
- Storing `errors` in state and forgetting to update it when a value changes.
- Validating on every keystroke and showing errors immediately (bad UX).
- Using `value` instead of `checked` for a checkbox.
- Forgetting `event.preventDefault()`, which reloads the page.
- Trusting client validation only. The server must validate again.

## Common follow-up questions
- How do you handle async validation such as "email already taken"?
- When is a form library worth it?
- How do you show a summary of errors and move focus to the first invalid field?
