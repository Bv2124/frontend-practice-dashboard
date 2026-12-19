# Server Actions with a form

**A Server Action is an async function that runs on the server but is called straight from a form or a Client Component.** Next.js turns it into a hidden POST endpoint, so you get a mutation without writing a Route Handler or a `fetch` call.

## Analogy
A restaurant **order slip**. The customer (browser) fills in the slip and hands it over; the kitchen (server) does the real work and the waiter brings back the result. The customer never walks into the kitchen.

## Key points
- Mark the function with `"use server"` (inside the function, or at the top of a file to export many actions).
- `<form action={addEntry}>` passes a `FormData` object to the action. It works **before hydration** and without JavaScript (progressive enhancement).
- Validate on the server. Client checks are only for user experience.
- Return a plain serializable object (for example `{ error: "..." }`) to send validation errors back. Use `useActionState` (React 19) in a Client Component to read it.
- `useFormStatus` (from `react-dom`) gives `pending` for a submit button inside the form. `useActionState` also returns an `isPending` flag.
- After writing data call `revalidatePath("/guestbook")` or `revalidateTag("entries")`. Use `redirect("/done")` to navigate after success.
- Every action is a **public endpoint**: always check authentication and authorization inside it, never trust hidden inputs.
- Actions run one after another per client (they are queued), so they are for **mutations**, not for fetching data.

## Example

```ts
// app/guestbook/actions.ts
"use server";

import { revalidatePath } from "next/cache";
import { addToDb } from "@/lib/db";

export type FormState = { error?: string; ok?: boolean };

export async function addEntry(_prev: FormState, formData: FormData): Promise<FormState> {
  const name = String(formData.get("name") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !message) return { error: "Name and message are required" };
  if (message.length > 200) return { error: "Message is too long (max 200)" };

  await addToDb({ name, message });
  revalidatePath("/guestbook"); // refresh the Server Component that lists entries
  return { ok: true };
}
```

```tsx
// app/guestbook/form.tsx
"use client";

import { useActionState } from "react";
import { addEntry } from "./actions";

export function GuestbookForm() {
  const [state, formAction, isPending] = useActionState(addEntry, {});
  return (
    <form action={formAction}>
      <input name="name" placeholder="Name" />
      <textarea name="message" placeholder="Message" />
      <button disabled={isPending}>{isPending ? "Signing..." : "Sign"}</button>
      {state.error && <p role="alert">{state.error}</p>}
    </form>
  );
}
```

## Request flow

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Server
  B->>S: POST (FormData + action id)
  S->>S: validate and write data
  S->>S: revalidatePath
  S-->>B: new UI plus returned state
```

## Server Action or Route Handler?

| Need | Pick |
|---|---|
| Form or button inside your own app | Server Action |
| Public API for mobile apps, webhooks, third parties | Route Handler |
| Fetch data for rendering | Server Component (not an action) |
| Custom headers, status codes, streaming | Route Handler |

## What to say in the interview
"A Server Action is an async function marked `use server`. I pass it to a form's `action`, it receives `FormData`, validates on the server, writes the data and calls `revalidatePath`. It works without JavaScript and gets enhanced after hydration. I treat it as a public endpoint, so I authenticate and validate inside it. For pending and error UI I use `useActionState` and `useFormStatus`."

## Common mistakes
- Trusting client side validation only.
- Forgetting authorization checks because "no one knows the URL".
- Using actions to read data (they are queued POSTs and are not cached).
- Returning non serializable values such as class instances.
- Forgetting `revalidatePath`, so the list stays stale.
- Calling `redirect` inside a `try/catch` (it works by throwing).

## Common follow-up questions
- How do you do an optimistic update? (`useOptimistic`)
- How do you upload a file? (`<input type="file">` appears in `FormData` as a `File`)
- How do you bind an extra argument? (`action.bind(null, id)`)
- How do you test an action? (call it as a function with a `FormData`)
