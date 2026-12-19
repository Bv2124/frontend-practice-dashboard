# Metadata: export metadata and generateMetadata

**In the App Router you describe a page's `<title>` and `<meta>` tags by exporting a `metadata` object (static) or an async `generateMetadata` function (dynamic) from a `page.tsx` or `layout.tsx`.**
Next.js reads those exports on the server and writes the tags into the `<head>`.

## Analogy
`metadata` is the **label printed on a box** before it ships. `generateMetadata` is the **label printer** that writes a fresh label for each box, using the box's contents (the route params).

## Key points
- `export const metadata = { title, description }` for values that never change per request.
- `export async function generateMetadata({ params })` when the values depend on params or data. `params` is a Promise.
- Both are server-only: do not export them from a `"use client"` file.
- A route segment cannot export **both** `metadata` and `generateMetadata`.
- Type them with `import type { Metadata } from "next"`.
- Layout metadata is inherited and merged by nested pages; `title: { template: "%s | Site", default: "Site" }` in a layout formats child titles.
- `openGraph`, `twitter`, `robots`, `alternates`, `icons` go in the same object. `themeColor` and `colorScheme` are deprecated here: use the `viewport` export.
- `fetch` calls made in `generateMetadata` are memoised with the page, so loading the same post twice does not double the requests.

## Syntax cheat sheet
```tsx
// app/about/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About us",
  description: "Who we are and what we build.",
};
```
```tsx
// app/blog/[slug]/page.tsx
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return { title: `Post: ${slug}`, description: `Read the post "${slug}".` };
}
```
Why: search engines and social apps read the `<head>` without running your JavaScript, so the metadata has to be produced on the server, per page.

## What to say in the interview
"For fixed SEO data I export a `metadata` object. When it depends on the URL or on data, I export an async `generateMetadata` that awaits `params`, fetches what it needs and returns the same shape. A segment can use only one of the two, and both are server-only."

## Common mistakes
- Exporting both `metadata` and `generateMetadata` from one file.
- Forgetting `export` (the object is then invisible to Next.js).
- Forgetting to `await params`.
- Putting them in a `"use client"` file.
- Misspelling the name (`generateMetaData`).

## Common follow-up questions
- How do you set a title template for the whole site?
- How do you add an Open Graph image for sharing?
- What replaces `themeColor` in `metadata`? (the `viewport` export)
