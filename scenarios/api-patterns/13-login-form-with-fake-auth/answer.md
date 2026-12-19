# Login form with fake auth

**A login form is a controlled form plus an async request: validate locally, send once, show a clear result.** The UI must handle idle, submitting, error and signed-in states without double submits or lost input.

## Analogy
A **security desk** at an office. The guard first checks you filled in the visitor card (validation), then phones the back office (API) while you wait at the desk (submitting). If the answer is no, you keep your card and try again.

## Key points
- **Controlled inputs**: `value` and `onChange` driven by one `values` object, handlers keyed by `name`.
- **Pure `validate(values)`** returns an `errors` object. Show a message only after blur or a submit attempt.
- Submit flow: `preventDefault`, validate, set `submitting`, `await login()` in `try / catch / finally`, release the button in `finally`.
- **Double submit guard**: disable the button and return early if already submitting.
- On failure keep the typed values and show the server message in `role="alert"`.
- Accessibility: `label htmlFor`, `aria-invalid`, `aria-describedby` to the error id, `noValidate` so custom messages show.
- Client validation is UX only. The server is the authority.

| Token storage | XSS can read it | CSRF risk | Note |
|---|---|---|---|
| Memory (state) | harder | none | lost on refresh |
| localStorage | yes | none | easy but exposed |
| httpOnly cookie | no | yes (use SameSite / CSRF token) | server sets it |

```js
async function handleSubmit(e) {
  e.preventDefault();
  if (status === "submitting") return;
  if (Object.keys(validate(values)).length) return;
  setStatus("submitting");
  try { setUser((await login(values)).user); }
  catch (err) { setServerError(err.message); }
  finally { setStatus("idle"); }
}
```

## What to say in the interview
"I keep the form in one values object with controlled inputs and a pure validate function. Errors show after blur or after a submit attempt. On submit I validate, set a submitting status, call the API in try, catch, finally, and ignore a second submit while it runs. Failures show in an alert and keep the input. I would note that the token should ideally live in an httpOnly cookie, and for bigger forms I would reach for React Hook Form with Zod."

## Common mistakes
- Forgetting `preventDefault`, which reloads the page.
- Showing every error while the user is still typing the first character.
- Clearing the form on a failed login.
- No disabled state, so a double click sends two requests.
- Telling the user whether the email or the password was wrong (leaks account existence).
- Storing the password anywhere.

## Common follow-up questions
- Where would you store the token and why?
- How do you handle expired sessions and refresh tokens?
- How would you implement a lockout after several failed attempts?
- How would you refactor this to React Hook Form and Zod?
