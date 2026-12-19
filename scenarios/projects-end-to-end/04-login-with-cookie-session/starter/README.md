# Your workspace

Build the app in your own folder or editor. Suggested order:

1. A demo user with a **hashed** password and `verifyCredentials(email, password)`
2. A session store (JSON file): `createSession`, `userForToken`, `destroySession`
3. `POST /api/login`: validate (`400`), verify (`401`), create the session, set the httpOnly cookie
4. `GET /api/me` (protected, `401` when logged out) and `POST /api/logout`
5. The `/login` page with a form: disabled button while sending, error message, redirect on success
6. The protected `/dashboard` page: check the session **on the server**, `redirect("/login")` when there is none
7. A logout button, then review the cookie flags and the error messages

Demo login: `demo@example.com` / `password123`

Time budget: 60 minutes. See `projects/04-login-with-cookie-session/README.md` for the plan.
