# Dynamic form fields (add and remove rows)

**A dynamic form is an array of row objects in state, each with a stable id.** Add pushes a new object, remove filters one out, and typing maps over the array changing exactly one row.

## Analogy
Think of a **guest list on a clipboard**. Each line has its own sticker number (the id). If you cross out line 2, the other lines keep their stickers, so nobody's name gets swapped. If you identified lines by their position instead, crossing out line 2 would silently give line 3's details to line 2.

## Key points
- State shape: `rows = [{ id, name, email }]`. A `useRef` counter gives new ids.
- **Key = id, never the index.** With index keys, removing a middle row makes React reuse the DOM node and its input state for the wrong row. This is the #1 bug in this exercise.
- One change handler: `rows.map(r => r.id === id ? { ...r, [e.target.name]: e.target.value } : r)`. Computed property names keep it generic.
- Add with spread (`[...rows, newRow()]`), remove with `filter`. Guard `MAX_ROWS` and the minimum of one row.
- Validation is a **pure function**: `validate(rows)` returns `{ [rowId]: { name?, email? } }`. It is easy to test and independent from React.
- Errors can be state set on submit (`setErrors(validate(rows))`), cleared per field on change if you want live feedback.
- Trim before validating and before output. A name of three spaces is empty.
- Email regex: keep it simple (`/^\S+@\S+\.\S+$/`). Real validation happens on the server (a confirmation mail).
- A11y: real labels, `aria-invalid`, `aria-describedby` on the error text, and `role="alert"` or a polite live region for errors.
- With react-hook-form, `useFieldArray` does the same job (`append`, `remove`, auto generated `id`) with less code and fewer re-renders.

## What to say in the interview
"I model the form as an array of rows with stable ids from a ref counter, and I key the rows by id because index keys would shift input state when removing a middle row. One generic handler updates a single row with map and a computed property name. Add and remove are immutable and respect the min and max. Validation is a pure function returning errors by row id, run on submit, and each input links to its message with `aria-describedby`. For larger forms I would reach for `useFieldArray` from react-hook-form."

## Common mistakes
- `key={index}` (state jumps to the wrong row after removing).
- Mutating `rows[i].name = value`, then calling `setRows(rows)`.
- Using `Date.now()` for ids, where two quick clicks collide.
- Forgetting to trim, so whitespace passes validation.
- Labels missing or all identical ("Name"), unusable for screen readers. Include the row number.

## Common follow-up questions
- Why is the index a bad key here, and how would you demonstrate it?
- How would you require unique emails?
- How would you focus the new row after Add?
- How would you implement it with `useFieldArray`?
