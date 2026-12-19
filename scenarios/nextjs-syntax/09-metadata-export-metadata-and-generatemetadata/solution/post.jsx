/**
 * WHAT:  Dynamic page metadata: an exported async `generateMetadata({ params })` function.
 * WHY:   A blog post needs its own title per URL. This is how the App Router does per-page SEO.
 * HOW:
 *   1. Export an async function named `generateMetadata`.
 *   2. It receives the same `params` Promise as the page.
 *   3. Await it, then return a metadata object built from the values.
 * EDGE CASES: never export both `metadata` and `generateMetadata` from the same file.
 */

// STEP 1: same file as the page, same params, but it returns metadata instead of JSX.
// COMMON MISTAKE: exporting `metadata` as well. Next.js does not allow both in one segment.
export async function generateMetadata({ params }) {
  // STEP 2: params is a Promise, so await it. (Awaiting a value you already have is harmless.)
  const { slug } = await params;

  // STEP 3: return a normal metadata object.
  // INTERVIEW TIP: in a real app you would also fetch the post here. fetch() calls are memoised,
  // so the page and generateMetadata can both ask for it without two network trips.
  return {
    title: `Post: ${slug}`,
    description: `Read the post "${slug}".`,
  };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  return <h1>Post: {slug}</h1>;
}
