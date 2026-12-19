# notFound, redirect and Link

Edit `page.jsx` (in a real app: `app/posts/[id]/page.tsx`) so the page can **show** a post, **redirect** an old URL, **404** an unknown id, and **link** back to the list. The test file `page.test.jsx` is provided: **Run tests** and make every test green.

## Requirements
- `/posts/1` and `/posts/2` render the post title in an `<h1>` plus a link `Back to all posts` pointing to `/posts` (use `<Link>`).
- `/posts/old` calls `redirect("/posts/1")`.
- Any other id (for example `99`) calls `notFound()`.

| URL | What happens |
|---|---|
| `/posts/1` | `<h1>Hello Next.js</h1>` + link to `/posts` |
| `/posts/2` | `<h1>Server Components</h1>` + link to `/posts` |
| `/posts/old` | redirect to `/posts/1` |
| `/posts/99` | not found (404) |

## Syntax you need
```tsx
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
```

`notFound()` and `redirect()` work by **throwing**: nothing after them runs, so no `return` is needed, and they must not be wrapped in `try/catch`.

```tsx
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === "moved") redirect("/new-home");
  const item = catalogue[slug];
  if (!item) notFound();
  return <h1>{item}</h1>;
}
```

`<Link>` takes `href` and renders an `<a>` that navigates without a full reload:

```tsx
<Link href="/about">About us</Link>
```

## How it is checked
Vitest calls your page like Next.js does (`await Page({ params: Promise.resolve({ id }) })`). Five tests check:
1. `1` renders `Hello Next.js` in the `h1`.
2. `2` renders `Server Components`.
3. The link named `Back to all posts` is an anchor with `href="/posts"`.
4. `99` makes the page **throw** an error with digest `NEXT_HTTP_ERROR_FALLBACK;404` (that is what `notFound()` throws).
5. `old` makes the page **throw** an error with a digest starting with `NEXT_REDIRECT` that contains `/posts/1`.
