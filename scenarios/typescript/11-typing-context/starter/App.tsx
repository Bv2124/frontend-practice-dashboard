import { AuthProvider, useAuth } from "./AuthContext";

function Panel() {
  const { user, login, logout } = useAuth();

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
  return (
    <AuthProvider>
      <div style={{ fontFamily: "system-ui", padding: 24 }}>
        <h2>Typed context</h2>
        <Panel />
      </div>
    </AuthProvider>
  );
}
