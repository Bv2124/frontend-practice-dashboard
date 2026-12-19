# Reference solution notes

The complete project is in `projects/04-login-with-cookie-session/`.

## Walkthrough
1. `lib/auth.js`: the demo user (scrypt hash), `verifyCredentials` (constant-time compare, one error for both failures), the session store in `data/sessions.json` (stores the SHA-256 of the token and an expiry), and `cookieOptions`.
2. `lib/session.js`: `getCurrentUser()` reads the cookie with `await cookies()` and looks the session up. Pages and API routes share it.
3. `app/api/login/route.js`: `400` bad body, `401` bad credentials, otherwise create the session and set the cookie.
4. `app/api/me/route.js` and `app/api/logout/route.js`: a protected API and a logout that deletes the server session and the cookie.
5. `app/login/page.js` + `login-form.js`: a server page that redirects logged-in users away, wrapping the client form.
6. `app/dashboard/page.js` + `logout-button.js`: the protected server component with `redirect("/login")`.

## Things to say out loud
- Why the cookie holds a random id and not user data.
- Why the server stores only the hash of the token.
- Why the check runs on the server and not in a `useEffect`.
- What you would add for production: rate limiting, CSRF tokens, session rotation, a user database, sign up and password reset.
