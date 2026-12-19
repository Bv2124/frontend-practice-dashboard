# useReducer

Build a small **contact form** whose state lives in a `useReducer`. The form has a few fields and a submit status (`idle`, `submitting`, `success`, `error`). This is the kind of state where several values change together, which is where `useReducer` shines.

## Requirements

1. State shape: `{ values: { name, email, message }, status: "idle" | "submitting" | "success" | "error", error: string | null }`.
2. Export a **pure** `reducer(state, action)` and an `init(initialValues)` function (lazy initial state). Actions:

   | Action | Effect |
   |---|---|
   | `{ type: "change", field, value }` | update one value, set `status` back to `"idle"` and clear `error` |
   | `{ type: "submit" }` | `status = "submitting"`, clear `error`. **Ignored** if already submitting |
   | `{ type: "success" }` | `status = "success"` and clear the values |
   | `{ type: "failure", error }` | `status = "error"`, store the message, **keep** the values |
   | `{ type: "reset" }` | go back to the initial state |

   Any other action type throws an `Error`.
3. The component uses `useReducer(reducer, EMPTY_VALUES, init)`. Inputs are controlled and `dispatch({ type: "change", ... })` on every keystroke.
4. On submit: call the provided `sendMessage(values)` (a fake API). Dispatch `submit` first, then `success` or `failure` depending on the result. Disable the inputs and the button while submitting.
5. Show a green message on success and a red message (with the error text) on failure. A **Reset** button restores the empty form.
6. The fake API fails when the email contains the word `fail`, so you can see the error path.
7. The reducer must never mutate `state` and must not perform side effects.

## Expected behaviour

| Do this | See this |
|---|---|
| Type in the fields | values update, any old message disappears |
| Submit valid data | button says "Sending...", then "Message sent" and the form is empty |
| Use an email like `fail@x.com` | "Sending...", then an error message, values are kept |
| Click **Reset** | everything back to empty and `idle` |
| (Console) `reducer(state, { type: "submit" })` twice | the second call returns the SAME state object |

## Acceptance checklist
- [ ] One `useReducer`, no separate `useState` for status or values
- [ ] Reducer is pure, exported, handles every action above and throws on unknown ones
- [ ] Lazy initial state via the third argument
- [ ] Side effects live in the handler, not in the reducer
- [ ] Invalid transition (`submit` while submitting) is ignored

The app prints a few labelled checks of the reducer in the console.
