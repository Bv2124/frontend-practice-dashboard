# Server Action with FormData

**A Server Action is an async function marked with `"use server"` that React runs on the server when a `<form action={...}>` is submitted; it receives the form's `FormData`.**
It replaces a hand-written POST endpoint for most forms and can validate, save and redirect.

## Analogy
A Server Action is the **drop box at a post office with a clerk behind it**: you fill in a paper form (the inputs), slide it through the slot (submit), and the clerk (server function) checks it, files it, and either hands back a note ("title required") or walks you to the next counter (redirect).

## Key points
- `"use server"` at the top of a file makes every export a Server Action. An inline `"use server"` as the first line inside an async function marks just that function (server components only).
- A `"use server"` file may export only async functions at runtime (no constants, no objects).
- `<form action={fn}>`: the browser sends the inputs; the function gets a `FormData`. Fields are matched by `name`.
- `formData.get("title")` returns `string | File | null`. Check `typeof x === "string"`.
- Validate on the server even when the form has `required`: anyone can call the action directly. Also check authentication / permission inside it.
- Return a plain serialisable object for errors (for example `{ ok: false, error }`); read it in the client with `useActionState`.
- `redirect()` after success (throws, keep it last and outside try/catch). `revalidatePath("/posts")` refreshes cached data.
- Works without JavaScript (progressive enhancement) when used in a server-rendered form.

## Syntax cheat sheet
```tsx
// app/actions.ts
"use server";

import { redirect } from "next/navigation";

export async function createPost(formData: FormData) {
  const raw = formData.get("title");
  const title = typeof raw === "string" ? raw.trim() : "";
  if (!title) return { ok: false, error: "Title is required" };
  if (title.length < 3) return { ok: false, error: "Title must be at least 3 characters" };

  await db.posts.create({ title });
  redirect("/posts");
}
```
```tsx
// app/posts/new/page.tsx
import { createPost } from "../../actions";

export default function NewPost() {
  return (
    <form action={createPost}>
      <input name="title" />
      <button type="submit">Save</button>
    </form>
  );
}
```
Why: the directive tells the bundler "this code only runs on the server", so the browser gets a safe reference instead of the code, and the form posts to it automatically.

## What to say in the interview
"A Server Action is an async function with the `use server` directive. I attach it to a form's `action`, read the fields from `FormData`, validate and authorise on the server because it is effectively a public endpoint, return an error object when input is bad, and `redirect` (or `revalidatePath`) on success."

## Common mistakes
- Forgetting `"use server"` (the function then runs in the wrong place or the form does nothing).
- Calling `.trim()` on `formData.get(...)` without checking the type (null or File).
- Trusting client side validation only.
- Exporting a non-function from a `"use server"` file.
- Wrapping `redirect()` in try/catch.
- Missing `name` attribute on inputs (the field is not in the FormData).

## Common follow-up questions
- How do you show the returned error in the UI? (`useActionState`)
- How do you show a pending state? (`useFormStatus`)
- Server Action vs Route Handler: when would you pick each?
