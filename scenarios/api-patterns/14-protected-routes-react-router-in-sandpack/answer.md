# Protected routes (React Router in Sandpack)

**A protected route is a route that only renders for an authenticated user and redirects everyone else to a login page.** In React Router v6 you write it once as a layout route that renders `<Outlet />` or `<Navigate />`.

## Analogy
A **keycard door** in front of a corridor of offices. The door checks your card once. If it is valid you walk past it to any office (child route). If not, you are sent to reception (login), and reception remembers which office you wanted.

## Key points
- A **layout route** has an `element` but no `path`. Its children inherit the guard and the URL is unchanged.
- Allowed: `return <Outlet />`. Not allowed: `return <Navigate to="/login" replace state={{ from: location }} />`.
- Use `replace` so the Back button does not return to the protected URL and redirect again.
- **Loading state**: restoring a session is async. If you redirect while `loading`, logged in users flash to the login page on every refresh. Show a spinner or message first.
- After login: `navigate(from, { replace: true })` with `from = location.state?.from?.pathname ?? "/dashboard"`.
- `<Navigate>` redirects during render, `useNavigate()` redirects inside event handlers and effects.
- `MemoryRouter` stores the URL in memory: ideal for Sandpack previews and tests. Use `BrowserRouter` in production.
- **It is UX, not security.** Anyone can read the JavaScript bundle. Every API call must be authorised on the server.

| Situation | What the guard does |
|---|---|
| session still loading | shows "Checking session..." |
| no user | redirect to `/login`, remember `from` |
| user | renders the child route |
| role missing (extension) | redirect to a 403 page |

```jsx
function ProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <p>Checking session...</p>;
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  return <Outlet />;
}

<Route element={<ProtectedRoute />}>
  <Route path="/dashboard" element={<Dashboard />} />
</Route>
```

## What to say in the interview
"I write one ProtectedRoute layout component. It reads the user and a loading flag from an auth context. While loading it shows a placeholder, without a user it redirects to login with replace and passes the original location in state, otherwise it renders an Outlet. I wrap all private routes in it, and login navigates back to the saved location. I would also stress that this only controls the UI: the API must check the token or cookie on every request."

## Common mistakes
- Redirecting before the session check finishes.
- Forgetting `replace`, which creates Back button loops.
- Checking auth separately inside every page.
- Believing a client side guard protects data.
- Calling `navigate()` during render (use `<Navigate>` instead).
- Putting `Router` below the components that use router hooks.

## Common follow-up questions
- How would you add role based access (admin only)?
- How do loaders in `createBrowserRouter` change this pattern?
- How would you handle a token that expires while the user is on a private page?
- How would you test the guard with React Testing Library and `MemoryRouter`?
