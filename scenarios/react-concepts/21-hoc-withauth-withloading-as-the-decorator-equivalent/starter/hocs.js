import { useAuth } from "./AuthContext";

// Helper: readable name for React DevTools.
function nameOf(Component) {
  return Component.displayName || Component.name || "Component";
}

// TODO 1: withLoading(Wrapped) returns a component.
// If props.isLoading is true render <p>Loading...</p>, else render <Wrapped /> with the other props.
export function withLoading(Wrapped) {
  return Wrapped; // placeholder: returns the original, so nothing changes yet
}

// TODO 2: withAuth(Wrapped) returns a component that calls useAuth().
// No user: <p>Please log in</p>. User: <Wrapped {...props} user={user} />.
export function withAuth(Wrapped) {
  return Wrapped;
}

// TODO 3 (bonus): compose(...hocs) => (Component) => hocs applied right to left.
export function compose(...hocs) {
  return (Component) => Component;
}

// Keep the import used so the starter runs.
void useAuth;
void nameOf;
