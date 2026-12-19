import { useState } from "react";
import { AuthContext } from "./AuthContext";
import { withAuth, withLoading } from "./hocs";
import "./styles.css";

function Dashboard({ user, items }) {
  return (
    <section>
      <h3>Dashboard for {user?.name}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

// TODO 4: wrap Dashboard with both HOCs, at MODULE level (not inside App).
const SafeDashboard = Dashboard;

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
