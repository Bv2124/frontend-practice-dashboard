# Test a form with validation

`LoginForm.jsx` is finished. It has an **Email** field, a **Password** field and a **Log in** button. It validates on submit and calls the `onSubmit` prop only when the data is valid. Your job is to write the tests in `LoginForm.test.jsx`.

## Validation rules (already implemented)
| Field | Input | Result |
|---|---|---|
| Email | empty or only spaces | error `Email is required` |
| Email | `not-an-email` | error `Enter a valid email` |
| Email | `ada@example.com` | no error |
| Password | empty | error `Password is required` |
| Password | `short` (under 8 characters) | error `Password must be at least 8 characters` |
| Password | `correct-horse` | no error |

Error messages are rendered with `role="alert"`. `onSubmit` receives `{ email, password }` with the email trimmed.

## What to test
1. An empty form shows both required errors and does **not** call `onSubmit`.
2. A bad email shows `Enter a valid email`.
3. A short password shows the length error.
4. Valid input calls `onSubmit` exactly once with `{ email: "ada@example.com", password: "correct-horse" }`, even if the email was typed with spaces around it.
5. After a failed submit, fixing the values and submitting again removes the errors.

## How it runs
**Run tests** starts Vitest with jsdom. The starter has one passing test and five `it.todo` entries. Replace each todo with a real test.

> Interact like a user: find fields by their **label**, type with `userEvent`, click the real button. Do not call `validate` or read state directly.
