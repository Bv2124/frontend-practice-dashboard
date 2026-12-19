# Metadata: export metadata and generateMetadata

Next.js builds the `<title>` and `<meta>` tags from exports in a page file. Fill in **both** forms. You edit two files, and `metadata.test.jsx` is provided: **Run tests** and make it green.

> Real files: `about.jsx` is `app/about/page.tsx`, `post.jsx` is `app/blog/[slug]/page.tsx`. A single route segment may export `metadata` **or** `generateMetadata`, never both: that is why there are two files.

## Requirements
1. `about.jsx`: export a constant `metadata` with `title: "About us"` and `description: "Who we are and what we build."`.
2. `post.jsx`: export an **async** function `generateMetadata({ params })` that awaits `params` (a Promise) and returns:
   - `title`: `Post: <slug>`
   - `description`: `Read the post "<slug>".`

| Page | Exported | Result |
|---|---|---|
| `/about` | `metadata` | `{ title: "About us", description: "Who we are and what we build." }` |
| `/blog/hello` | `generateMetadata` | `{ title: "Post: hello", description: 'Read the post "hello".' }` |

## Syntax you need
Static metadata: a plain object with a fixed name.

```tsx
// app/contact/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach us.",
};
```

Dynamic metadata: an async function that gets the same `params` Promise as the page.

```tsx
// app/shop/[item]/page.tsx
export async function generateMetadata({ params }: { params: Promise<{ item: string }> }): Promise<Metadata> {
  const { item } = await params;
  return { title: `Buy ${item}` };
}
```

Both must be **exported** from a server component file (not a `"use client"` file).

## How it is checked
Six tests call your exports directly (no rendering):
1. `metadata.title` is `About us`.
2. `metadata.description` is the given sentence.
3. `generateMetadata(...)` returns a Promise (it is `async`).
4. `Post: hello` for slug `hello`.
5. `Post: second` for slug `second` (it really uses the slug).
6. The description for `intro` is `Read the post "intro".`
