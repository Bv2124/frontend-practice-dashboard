/**
 * WHAT:  A dynamic page: /blog/[slug] shows the slug it was opened with.
 * WHY:   Interviewers check that you know pages are (async) server components and that
 *        `params` is a Promise in current Next.js, so it must be awaited.
 * HOW:
 *   1. File convention: app/blog/[slug]/page.tsx (the real name; .jsx here for the test runner).
 *   2. Export a default function. Make it `async` so it can use `await`.
 *   3. Receive `{ params }`, a Promise of `{ slug: string }`.
 *   4. `await` it, then use the value in the JSX.
 * EDGE CASES: forgetting `await` gives a Promise instead of the slug.
 */

// STEP 1: `async` lets a server component await data. Client components cannot be async.
export default async function Page({ params }) {
  // STEP 2: unwrap the params Promise.
  // COMMON MISTAKE: `const { slug } = params;` gives `undefined` because a Promise has no `slug`.
  const { slug } = await params;

  // STEP 3: use the value in the JSX like any other variable.
  // INTERVIEW TIP: no useEffect, no loading state. The server waits, then sends finished HTML.
  return (
    <main>
      <h1>Post: {slug}</h1>
      <p>Path: /blog/{slug}</p>
    </main>
  );
}
