import { useState } from "react";
import { AuthContext } from "./AuthContext";
import { compose, withAuth, withLoading } from "./hocs";
import "./styles.css";

function Dashboard({ user, items }) {
  return (
    <section>
      <h3>Dashboard for {user.name}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

// STEP 4: enhance ONCE at module level.
// COMMON MISTAKE: calling withAuth(Dashboard) inside App creates a new component type
// every render, so React would unmount and remount the dashboard each time.
// Order: withAuth is outer (checked first), withLoading is inner.
const SafeDashboard = withAuth(withLoading(Dashboard));

// The bonus helper gives the same result and reads left to right:
const SafeDashboard2 = compose(withAuth, withLoading)(Dashboard);
console.log("1. names:", SafeDashboard.displayName, "|", SafeDashboard2.displayName);

export default function App() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const auth = { user, login: () => setUser({ name: "Ada" }), logout: () => setUser(null) };

  return (
    <AuthContext.Provider value={auth}>
      <main className="card">
        <h1>HOCs</h1>
        <div className="row">
          <button onClick={user ? auth.logout : auth.login}>{user ? "Log out" : "Log in"}</button>
          <button onClick={() => setIsLoading((v) => !v)}>Toggle isLoading ({String(isLoading)})</button>
        </div>
        <SafeDashboard isLoading={isLoading} items={["Inbox", "Reports", "Settings"]} />
      </main>
    </AuthContext.Provider>
  );
}
