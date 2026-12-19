# Typing Context

Create a **typed `AuthContext`** and a safe hook to read it.

## Requirements
1. `User` is `{ id: number; name: string }`.
2. The context value is:

```ts
interface AuthValue {
  user: User | null;
  login: (name: string) => void;   // sets user to { id: 1, name }
  logout: () => void;              // sets user to null
}
```

3. `AuthProvider` takes `children` and provides the value.
4. `useAuth()` returns an `AuthValue` (**never** `null`). If it is called outside a provider it must **throw** `Error("useAuth must be used inside <AuthProvider>")`.
5. The `App` shows "Hello, <name>" with a Log out button when logged in, and a Log in button otherwise.
6. `App` must NOT need `?.` or `!` to use the context value.

| Situation | Result |
|---|---|
| Not logged in | text "You are signed out", a "Log in as Asha" button |
| After login | "Hello, Asha" and a "Log out" button |
| `useAuth()` without provider | throws the error above |

> Sandpack does not type-check. Use **Check types** to run `tsc --noEmit`.
