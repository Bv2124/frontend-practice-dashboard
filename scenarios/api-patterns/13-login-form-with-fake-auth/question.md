# Login form with fake auth

Build a login form that talks to a fake auth API.

## Requirements
1. Fields: **Email** and **Password**, both controlled, with proper `<label>`s.
2. Validation (before calling the API):
   - email must be non empty and look like an email (`a@b.c`)
   - password must be at least 6 characters
   - show the message under the field once it was touched (blurred) or after a submit attempt
3. On submit call `login({ email, password })` from `authApi.js` (it answers after 500 ms).
4. While the request runs: the button says **Signing in...** and is disabled, and a second submit is ignored.
5. On failure show the server message in an alert (`role="alert"`), keep what the user typed, and let them try again.
6. On success hide the form and show **Welcome, {name}** with a **Log out** button that returns to the form (and clears the password).

## The fake API
| Input | Result |
|---|---|
| `demo@example.com` / `password123` | resolves `{ token, user: { name: "Demo User" } }` |
| anything else | rejects with `Invalid email or password` |
| "Simulate server down" checked | rejects with `Network error, please try again` |

## Expected behaviour
| Action | Result |
|---|---|
| Submit with empty fields | field errors shown, no API call |
| Submit `demo@example.com` / `wrong-pass` | alert "Invalid email or password" |
| Submit the correct credentials | "Welcome, Demo User" |

> Note: this is a front end exercise. A real app never validates passwords in the browser. The server decides.
