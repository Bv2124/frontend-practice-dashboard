# generateMetadata for SEO

**The App Router builds the `<head>` from two exports: a static `metadata` object, or an async `generateMetadata` function that can use route params and fetched data.** Next.js merges the metadata of layouts and pages, and renders it on the server so crawlers see it.

## Analogy
A **book jacket**. The cover, blurb and barcode describe the book to anyone browsing the shelf without opening it. Each book needs its own jacket text, but the publisher's logo and format are the same on all of them (layout defaults).

## Key points
- Only **Server Components** (layouts and pages) can export `metadata` or `generateMetadata`.
- `generateMetadata({ params, searchParams }, parent)` receives the same route data as the page. In Next.js 15+ `params` and `searchParams` are **Promises**.
- Metadata merges from the root layout down. A child **replaces** a field it defines (shallow merge for most keys). Use `title.template` in the layout so pages only give their own title.
- `metadataBase` in the root layout lets you write relative URLs for canonical and Open Graph images.
- Common fields: `title`, `description`, `alternates.canonical`, `openGraph` (title, description, images, type), `twitter`, `robots` (`index`, `follow`), `icons`.
- **No double fetching**: identical `fetch` GET requests are memoized during one render. For ORM or database calls wrap the function with React `cache()`.
- If the data does not exist, call `notFound()` in the page (and return generic metadata or call it in `generateMetadata` too) so the response is a real 404.
- Metadata can stream for dynamic pages in newer versions, but crawlers that execute no JavaScript still receive it in the HTML.
- Related file conventions: `app/sitemap.ts`, `app/robots.ts`, `opengraph-image.tsx`, `icon.png`.

```tsx
// app/layout.tsx: shared defaults for the whole site
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: { default: "My Blog", template: "%s | My Blog" },
  description: "Notes about the web.",
};
```
```tsx
// app/blog/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { db } from "@/lib/db";

// cache() memoizes per request, so metadata and page share ONE database call.
const getPost = cache(async (slug: string) => db.post.findUnique({ where: { slug } }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post not found" };

  return {
    title: post.title,                       // becomes "Post title | My Blog"
    description: post.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    robots: post.draft ? { index: false, follow: false } : undefined,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      images: [{ url: `/og/${slug}.png`, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound(); // real 404 status and the not-found UI
  return <article><h1>{post.title}</h1></article>;
}
```

## What to say in the interview
"For fixed pages I export a `metadata` object, for dynamic pages `generateMetadata`, which gets awaited params and can load the post. The root layout sets `metadataBase` and a `title.template`, and each page only gives what is unique: title, description, canonical and Open Graph. I share the data fetch between metadata and the page with `cache()` or fetch memoization, so it is one query. Missing data calls `notFound()` so crawlers get a real 404, and drafts get `robots: { index: false }`."

## Common mistakes
- Using `<Head>` from `next/head` or a manual `<head>` in the App Router.
- Exporting `metadata` from a Client Component (not allowed).
- Forgetting `await params` in Next.js 15+.
- Relative Open Graph image URLs without `metadataBase`.
- No canonical URL, so query variants compete as duplicate pages.
- Exporting both `metadata` and `generateMetadata` from the same file (not allowed).
- Letting a missing post render a "not found" message with a 200 status (soft 404).

## Common follow-up questions
- How does metadata merging work between a layout and a page?
- How do you generate an Open Graph image dynamically (`ImageResponse`)?
- What is structured data (JSON-LD) and where do you put it?
- How do you add `sitemap.xml` and `robots.txt`?
