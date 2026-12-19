/**
 * WHAT:  A small app that consumes a typed AuthContext through the useAuth hook.
 * WHY:   Shows the payoff of a well typed context: no `?.`, no `!`, no casts in the UI.
 * HOW:
 *   1. Wrap the tree in <AuthProvider>.
 *   2. Call useAuth() in any child: the value is a plain AuthValue.
 *   3. Branch on `user`: TypeScript narrows it from `User | null` to `User`.
 * EDGE CASES: signed out (user is null), logging in then out again.
 */
import { AuthProvider, useAuth } from "./AuthContext";

function Panel() {
  // STEP 1: useAuth() returns AuthValue (never null), so destructuring is safe.
  const { user, login, logout } = useAuth();

  // STEP 2: after this check TypeScript knows `user` is a User below it.
  if (!user) {
    return (
      <div>
        <p>You are signed out</p>
        <button onClick={() => login("Asha")}>Log in as Asha</button>
      </div>
    );
  }

  return (
    <div>
      <p>Hello, {user.name}</p>
      <button onClick={logout}>Log out</button>
    </div>
  );
}

export default function App() {
  // STEP 3: the provider must be above every component that calls useAuth().
  // COMMON MISTAKE: rendering <Panel /> outside the provider: useAuth throws a clear error.
  return (
    <AuthProvider>
      <div style={{ fontFamily: "system-ui", padding: 24 }}>
        <h2>Typed context</h2>
        <Panel />
      </div>
    </AuthProvider>
  );
}
