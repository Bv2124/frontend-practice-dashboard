import { useEffect, useState } from "react";

// Loads users from /api/users and renders one of four screens:
// loading, error, empty or the list.
export default function UserList() {
  const [status, setStatus] = useState("loading"); // "loading" | "error" | "success"
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // `ignore` stops a late response from updating an unmounted component.
    let ignore = false;

    async function load() {
      try {
        const response = await fetch("/api/users");
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        if (ignore) return;
        setUsers(data);
        setStatus("success");
      } catch {
        if (!ignore) setStatus("error");
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, []);

  if (status === "loading") return <p>Loading users...</p>;
  if (status === "error") return <p role="alert">Could not load users</p>;
  if (users.length === 0) return <p>No users yet</p>;

  return (
    <ul aria-label="Users">
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
