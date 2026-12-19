# Typing events

Below is a small **sign-up form** whose handlers use `any`. Give every handler a correct React event type.

## Requirements
1. The **name** and **email** `<input>`s share one `handleChange` for `ChangeEvent<HTMLInputElement>` (use `e.target.name`).
2. The **role** `<select>` has its own handler: `ChangeEvent<HTMLSelectElement>`.
3. The **form** `onSubmit` handler is a `FormEvent<HTMLFormElement>` and calls `preventDefault()`.
4. The **Reset** button `onClick` is a `MouseEvent<HTMLButtonElement>` and logs which mouse button / modifier was used (`e.shiftKey`).
5. The name input also handles `onKeyDown` (`KeyboardEvent<HTMLInputElement>`): pressing **Escape** clears the name.
6. Show the submitted data under the form.

No `any` may remain.

| Action | Expected |
|---|---|
| type "Asha" in name | state `name` is `"Asha"` |
| choose "editor" | `role` is `"editor"` |
| press Escape in the name box | name becomes empty |
| submit | the summary shows the submitted values and the page does not reload |

> Sandpack does not type-check. Use **Check types** (`tsc --noEmit`) to see the compile errors.
