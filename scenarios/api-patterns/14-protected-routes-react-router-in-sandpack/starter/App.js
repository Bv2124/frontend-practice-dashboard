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
    navigate("/");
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
  // MemoryRouter keeps the URL in memory, so it works in the Sandpack preview (no address bar).
  // In a real app you would use BrowserRouter (or createBrowserRouter) instead.
  return (
    <MemoryRouter initialEntries={["/"]}>
      <AuthProvider>
        <Nav />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />

            {/* TODO: these two routes are private. Wrap them in a layout route:
                <Route element={<ProtectedRoute />}> ...private routes... </Route> */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/settings" element={<Settings />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </AuthProvider>
    </MemoryRouter>
  );
}
