# notFound, redirect and Link

**`notFound()` and `redirect()` from `next/navigation` stop rendering by throwing a special error that Next.js turns into a 404 page or a redirect; `<Link>` from `next/link` is the anchor that navigates client side.**
Call them from server components, Server Actions and route handlers.

## Analogy
`notFound()` is a **librarian who says "that book does not exist" and ends the conversation**; `redirect()` is a **receptionist who says "that office moved, go to room 12"**; `<Link>` is the **signpost** that walks you there without leaving the building (no full page reload).

## Key points
- `import { notFound, redirect } from "next/navigation"`.
- `notFound()` throws an error with digest `NEXT_HTTP_ERROR_FALLBACK;404`; Next.js renders the nearest `not-found.tsx` (or the default 404) and sends status 404.
- `redirect("/path")` throws `NEXT_REDIRECT;replace;/path;307;`. In a Server Action the browser uses `push`; elsewhere `replace`. Use `permanentRedirect()` for 308.
- They return `never`, so TypeScript narrows what you checked: no `return notFound()` needed.
- **Do not wrap them in try/catch**; you would swallow the special error. If you must catch, rethrow with `unstable_rethrow`.
- `<Link href="/posts">` renders an `<a href>`, prefetches the target, and navigates client side. Use it for internal links; use `<a>` for external sites.
- In tests: `await expect(Page(...)).rejects.toMatchObject({ digest: expect.stringContaining("NEXT_HTTP_ERROR_FALLBACK;404") })`.

## Syntax cheat sheet
```tsx
// app/posts/[id]/page.tsx
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (id === "old") redirect("/posts/1");
  const title = posts[id];
  if (!title) notFound();
  return (
    <main>
      <h1>{title}</h1>
      <Link href="/posts">Back to all posts</Link>
    </main>
  );
}
```
Why: throwing is how a server component can abort rendering from deep inside a function, and `<Link>` keeps navigation fast and prefetched.

## What to say in the interview
"In a server component I call `notFound()` when data is missing and `redirect()` when a URL has moved. Both work by throwing, so I never put them inside a try/catch. For internal navigation I use `next/link`, which renders an anchor but navigates client side and prefetches the route."

## Common mistakes
- Wrapping `redirect()` / `notFound()` in `try/catch`.
- Returning a "Not found" `<div>` with status 200 instead of calling `notFound()` (search engines see a normal page).
- Using `<a href>` for internal links (full page reload).
- Calling `redirect()` inside an event handler (use `useRouter().push` there).
- Importing `redirect` from `next/server`.

## Common follow-up questions
- What does the `not-found.tsx` file do?
- 307 vs 308: `redirect` vs `permanentRedirect`?
- What does `<Link prefetch>` do?
