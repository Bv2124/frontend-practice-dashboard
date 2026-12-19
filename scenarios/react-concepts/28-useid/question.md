# useId

`TextField` uses the hard coded id `"field"`. When the form is rendered twice on the page, clicking the second label focuses the first input, and screen readers announce the wrong hint.

## Requirements
1. Fix `TextField` with `useId`: the `<label htmlFor>` must point to its own `<input id>`.
2. Connect the optional hint and error text with `aria-describedby`, deriving ids from the same base (`${id}-hint`, `${id}-error`). Set `aria-invalid` when there is an error.
3. `RadioGroup` needs a unique `name` per group so two groups on the page do not interfere. Generate it with `useId`.
4. `App` renders the same `SignupForm` **twice** side by side. Clicking any label must focus its own input, and each radio group must keep its own selection.

## Expected behaviour
| Action | Result |
|---|---|
| Click "Email" label in form 2 | Input of form 2 is focused |
| Pick "Monthly" in form 1 and "Yearly" in form 2 | Both stay selected independently |
| Empty email, field has `error` | Input has `aria-invalid="true"` and `aria-describedby` pointing to the error id |

> No `Math.random()`, no module level counters.
