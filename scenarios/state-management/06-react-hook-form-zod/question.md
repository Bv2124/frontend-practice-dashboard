# react-hook-form + zod (signup form)

Build a **signup form** with **react-hook-form** for the form state and **zod** for the validation rules, connected by `@hookform/resolvers`.

## Files
| File | Your job |
|---|---|
| `schema.js` | The zod schema with all rules and messages |
| `SignupForm.js` | `useForm` with the resolver, the fields, error messages, submit and server error handling |
| `App.js` | Given. Renders the form |

## Fields and rules
| Field | Rule | Message |
|---|---|---|
| `name` | at least 2 characters | `Name must be at least 2 characters` |
| `email` | valid email | `Enter a valid email address` |
| `age` | a number, integer, at least 18 | `Enter your age` (empty) / `You must be 18 or older` |
| `role` | one of `developer`, `designer`, `other` | `Pick a role` |
| `password` | at least 8 characters, at least one digit | `Password needs 8+ characters and a digit` |
| `confirm` | must equal `password` | `Passwords do not match` (shown on `confirm`) |
| `terms` | checkbox, must be checked | `You must accept the terms` |

## Behaviour
1. Validate when a field is touched (`mode: "onTouched"`), and re-validate on change after that.
2. Show each error under its field and mark the input `aria-invalid`.
3. Submitting with errors does NOT call the submit function.
4. Submit calls a fake server (`fakeSignup`). The email `taken@example.com` is rejected: show `That email is already registered` under the email field using `setError`.
5. While submitting the button is disabled and says `Creating...`.
6. On success show a success message and `reset()` the form. Never print the password.

## Expected behaviour
| Input | Result |
|---|---|
| Empty submit | all error messages appear |
| `abc` as email, tab away | `Enter a valid email address` |
| password `abcdefgh`, confirm `abcdefgh` | `Password needs 8+ characters and a digit` |
| `taken@example.com` with everything else valid | server error under email |
