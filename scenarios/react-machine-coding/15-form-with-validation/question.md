# Form with validation

Build a **sign-up form** with client-side validation. No libraries, just React state.

## Fields and rules
| Field | Rule | Error message |
|---|---|---|
| Name | required, at least 2 characters (spaces do not count) | `Name is required` / `Name must be at least 2 characters` |
| Email | required, must look like `a@b.c` | `Email is required` / `Enter a valid email` |
| Password | at least 8 characters and at least one digit | `Password must be at least 8 characters` / `Password needs a number` |
| Terms checkbox | must be ticked | `You must accept the terms` |

## Requirements
1. Every input has a visible `<label>` connected to it.
2. An error appears under a field **only after** the user leaves it (blur) or after they press **Create account**. Never before.
3. Errors disappear live as soon as the value becomes valid.
4. Pressing **Create account** with any error must NOT succeed. It reveals all errors at once.
5. A valid submit shows `Welcome, <name>! Your account was created.` and a **Start over** button that clears the form.
6. Invalid inputs get `aria-invalid="true"` and the error text is announced (`role="alert"`).

## Acceptance checklist (click through it in the preview)
- [ ] On first load no error text is visible.
- [ ] Type `a` in Name, then Tab away: `Name must be at least 2 characters` appears.
- [ ] Type `bob@x` in Email, Tab away: `Enter a valid email` appears. Change to `bob@x.io`: the error vanishes.
- [ ] Press **Create account** on an empty form: all four errors appear and no welcome message.
- [ ] Password `abcdefgh` shows `Password needs a number`; `abcdefg1` is accepted.
- [ ] A fully valid form shows the welcome message with the name.
- [ ] **Start over** returns to an empty form with no errors.

> Interviewers look for: one source of truth for values, derived errors, touched logic, and accessible markup.
