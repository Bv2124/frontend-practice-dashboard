import { useAuth } from "./auth";

export function Home() {
  return (
    <section>
      <h1>Home</h1>
      <p>This page is public. Try the Dashboard link while logged out.</p>
    </section>
  );
}

export function Dashboard() {
  const { user } = useAuth();
  return (
    <section>
      <h1>Dashboard</h1>
      <p>Hello, {user?.name}</p>
    </section>
  );
}

export function Settings() {
  return (
    <section>
      <h1>Settings</h1>
      <p>Private settings live here.</p>
    </section>
  );
}

export function NotFound() {
  return (
    <section>
      <h1>404</h1>
      <p>This page does not exist.</p>
    </section>
  );
}
