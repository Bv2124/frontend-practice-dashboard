import { Outlet } from "react-router-dom";
import { useAuth } from "./auth";

// A layout route: it renders the child routes through <Outlet />
// only when the visitor is allowed to see them.
export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  // TODO: while `loading` is true, return <p>Checking session...</p> (do not redirect yet)

  // TODO: if there is no `user`, return
  //   <Navigate to="/login" replace state={{ from: location }} />
  // Hint: get `location` from useLocation() and import Navigate and useLocation.

  // For now everybody gets in. That is the bug to fix.
  return <Outlet />;
}
