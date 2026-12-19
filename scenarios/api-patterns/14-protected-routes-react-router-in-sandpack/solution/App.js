/**
 * WHAT:  A small app with public and protected pages using React Router v6 and a fake
 *        auth context. Private pages are wrapped in one <ProtectedRoute> layout route.
 * WHY:   "Protect these routes" is a classic. It tests nested routes, Outlet, redirects,
 *        context, and thinking about the loading state of a session check.
 * HOW:
 *   1. <MemoryRouter> holds the URL in memory (works in Sandpack without an address bar).
 *   2. <AuthProvider> exposes { user, loading, login, logout } to every page.
 *   3. A pathless <Route element={<ProtectedRoute />}> guards all of its children.
 *   4. Login reads `location.state.from` and sends the user back after success.
 * EDGE CASES: deep link while logged out, reload (loading), logout on a private page,
 *             unknown URL (404), logged in user opening /login.
 */
import { MemoryRouter, NavLink, Route, Routes, useNavigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./auth";
import ProtectedRoute from "./ProtectedRoute";
import Login from "./Login";
import { Dashboard, Home, NotFound, Settings } from "./pages";
import "./styles.css";

// The top navigation. Uses NavLink so the current page gets the "active" class.
function Nav() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/"); // leave the private area right away
  }

  return (
    <nav aria-label="Main">
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/dashboard">Dashboard</NavLink>
      <NavLink to="/settings">Settings</NavLink>
      <span className="spacer" />
      {user ? (
        <button type="button" onClick={handleLogout}>Log out ({user.name})</button>
      ) : (
        <NavLink to="/login">Log in</NavLink>
      )}
    </nav>
  );
}

export default function App() {
  // STEP 1: router + auth provider at the top. The Router must be above anything that
  // uses hooks like useNavigate. MemoryRouter works in Sandpack and in tests.
  // INTERVIEW TIP: in a real app use BrowserRouter (or createBrowserRouter).
  return (
    <MemoryRouter initialEntries={["/"]}>
      <AuthProvider>
        <Nav />
        <main>
          <Routes>
            {/* STEP 2: public routes. */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />

            {/* STEP 3: a layout route with no path. It adds NO url segment, it only
                wraps its children with the guard, so we write the check once. */}
            {/* COMMON MISTAKE: copy pasting an `if (!user)` into every page component. */}
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/settings" element={<Settings />} />
            </Route>

            {/* STEP 4: everything else. */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </AuthProvider>
    </MemoryRouter>
  );
}
