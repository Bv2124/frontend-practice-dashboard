import { useFetch } from "./useFetch";
import type { Post, User } from "./fakeApi";

function Users() {
  // TODO: once useFetch is generic, call it as useFetch<User[]>("/api/users")
  // and remove the manual `(u: User)` annotation below.
  const result = useFetch("/api/users");

  if (result.status === "loading") return <p>Loading users...</p>;
  if (result.status === "error") return <p role="alert">Users failed: {result.error}</p>;

  return (
    <ul>
      {result.data.map((u: User) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  );
}

function Posts() {
  // TODO: use useFetch<Post[]> here as well.
  const result = useFetch("/api/posts");
  if (result.status === "loading") return <p>Loading posts...</p>;
  if (result.status === "error") return <p role="alert">Posts failed: {result.error}</p>;
  return (
    <ul>
      {result.data.map((p: Post) => (
        <li key={p.id}>{p.title}</li>
      ))}
    </ul>
  );
}

function Broken() {
  const result = useFetch("/api/broken");
  if (result.status === "loading") return <p>Loading broken...</p>;
  if (result.status === "error") {
    return (
      <p role="alert">
        {result.error} <button onClick={result.refetch}>Retry</button>
      </p>
    );
  }
  return <p>{result.data.join(", ")}</p>;
}

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui", padding: 24 }}>
      <h2>Generic useFetch&lt;T&gt;</h2>
      <h3>Users</h3>
      <Users />
      <h3>Posts</h3>
      <Posts />
      <h3>Broken endpoint</h3>
      <Broken />
    </div>
  );
}
