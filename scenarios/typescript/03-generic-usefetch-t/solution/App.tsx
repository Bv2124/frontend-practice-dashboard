/**
 * WHAT:  Three panels that use the generic hook: users, posts and a broken endpoint.
 * WHY:   Shows the payoff of a typed hook: `data` has the right type with no casts in the UI.
 * HOW:
 *   1. Call `useFetch<User[]>(...)`, the type argument tells TypeScript what the data is.
 *   2. Branch on `result.status`. Each branch sees only the fields that exist there.
 *   3. Wire the Retry button to `refetch`.
 * EDGE CASES: loading state, error state with retry, empty list.
 */
import { useFetch } from "./useFetch";
import type { Post, User } from "./fakeApi";

function Users() {
  // STEP 1: <User[]> is the contract. result.data will be User[] in the success branch.
  const result = useFetch<User[]>("/api/users");

  // STEP 2: narrowing. After this `if`, TypeScript knows result is the loading variant.
  if (result.status === "loading") return <p>Loading users...</p>;
  if (result.status === "error") return <p role="alert">Users failed: {result.error}</p>;

  // Here result is { status: "success"; data: User[] }.
  // COMMON MISTAKE: reading result.data above the checks is a compile error. That is the point.
  return (
    <ul>
      {result.data.length === 0 && <li>No users</li>}
      {result.data.map((u) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  );
}

function Posts() {
  const result = useFetch<Post[]>("/api/posts");
  if (result.status === "loading") return <p>Loading posts...</p>;
  if (result.status === "error") return <p role="alert">Posts failed: {result.error}</p>;
  // result.data[0].nme would be a compile error (typo), because data is Post[].
  return (
    <ul>
      {result.data.map((p) => (
        <li key={p.id}>{p.title}</li>
      ))}
    </ul>
  );
}

function Broken() {
  // The type argument is still required: the compiler cannot guess T from a string URL.
  const result = useFetch<string[]>("/api/broken");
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
