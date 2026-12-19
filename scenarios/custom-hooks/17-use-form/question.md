# useForm

Write a small form hook `useForm({ initialValues, validate, onSubmit })` that manages values, validation errors, touched fields and the submitting state. The demo uses it in two forms: a signup form and a newsletter form.

You edit **`useForm.js`**. `App.js` is the demo and is already finished.

## API

```js
const {
  values, errors, touched, isSubmitting, isValid,
  handleChange, handleBlur, handleSubmit, reset,
} = useForm({ initialValues, validate, onSubmit })
```

| Input | Meaning |
|---|---|
| `initialValues` | Object with one key per field, e.g. `{ email: "", terms: false }`. |
| `validate(values)` | Returns an object `{ field: "message" }`. Empty object means valid. Optional. |
| `onSubmit(values)` | Called only when valid. May return a Promise. |

| Result | Meaning |
|---|---|
| `values` | Current field values. |
| `errors` | Result of `validate(values)` for the current values (`{}` if none). |
| `touched` | `{ field: true }` for fields the user has blurred or tried to submit. |
| `isSubmitting` | `true` while `onSubmit` is running. |
| `isValid` | `true` when `errors` is empty. |
| `handleChange(event)` | Works for text inputs, selects and checkboxes, using the input's `name`. |
| `handleBlur(event)` | Marks that field as touched. |
| `handleSubmit(event)` | Prevents the page reload, touches all fields, validates, then runs `onSubmit`. |
| `reset()` | Restores `initialValues`, clears `touched`. |

## Requirements
1. One `handleChange` for every field (text, checkbox) via `name`.
2. Errors show only for touched fields (the demo checks `touched[field] && errors[field]`), but submit touches everything.
3. An invalid submit does not call `onSubmit`.
4. `isSubmitting` is `true` while an async `onSubmit` runs and is always set back, even if it throws.
5. Double-submit protection: a second submit while submitting is ignored.
6. `reset()` returns to the initial state.

## Expected behaviour
| Action | Result |
|---|---|
| Type an invalid email, then tab away | "Enter a valid email" appears under it |
| Click Submit on an empty form | every field shows its error, `onSubmit` not called |
| Fill everything, Submit | button shows "Submitting...", then the values appear below |
| Click Reset | fields are empty again and errors disappear |
