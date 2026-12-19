# Server Action with FormData

A **Server Action** is an `async` function that runs on the server when a form is submitted. Finish `createPost` in `actions.js` (in a real app: `app/actions.ts`) so the tests in `actions.test.js` pass. `db.js` is provided (a plain array called `posts`).

## Requirements
- Put the `"use server"` directive as the **first statement** of `actions.js`.
- Read the `title` field from the `FormData`.
- Trim it. Empty or missing: return `{ ok: false, error: "Title is required" }`.
- Shorter than 3 characters: return `{ ok: false, error: "Title must be at least 3 characters" }`.
- Valid: push `{ title }` into `posts` and `redirect("/posts")`.

| `title` field | Result |
|---|---|
| (missing) or `"   "` | `{ ok: false, error: "Title is required" }` |
| `"Hi"` | `{ ok: false, error: "Title must be at least 3 characters" }` |
| `"  Hello Actions  "` | saves `{ title: "Hello Actions" }`, then redirects to `/posts` |

## Syntax you need
```tsx
// app/actions.ts
"use server";

import { redirect } from "next/navigation";

export async function subscribe(formData: FormData) {
  const raw = formData.get("email");                 // string | File | null
  const email = typeof raw === "string" ? raw.trim() : "";
  if (!email.includes("@")) return { ok: false, error: "Invalid email" };
  // ... save it ...
  redirect("/thanks");                                // throws; keep it last
}
```

Using it in a form: the input `name` is the key, and the function is the `action`.

```tsx
<form action={subscribe}>
  <input name="email" type="email" />
  <button type="submit">Join</button>
</form>
```

A `"use server"` file may export **only async functions** (that is why `posts` lives in `db.js`).

## How it is checked
Six tests call `createPost` with a `FormData` they build:
1. The file starts with the `"use server"` directive (read with `node:fs`).
2. Missing title returns the "required" error.
3. Spaces only returns the "required" error.
4. `"Hi"` returns the "at least 3 characters" error and saves nothing.
5. `"  Hello Actions  "` saves the **trimmed** title.
6. A valid title makes the action **throw** a redirect (`NEXT_REDIRECT`, path `/posts`).
