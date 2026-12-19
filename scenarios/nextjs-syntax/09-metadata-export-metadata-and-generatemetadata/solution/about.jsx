/**
 * WHAT:  Static page metadata: an exported `metadata` object.
 * WHY:   Metadata drives the browser tab title and the search / social previews, so interviewers
 *        ask how you set it per page and when you need the dynamic version.
 * HOW:
 *   1. In a page.tsx or layout.tsx (a server component), export a constant named `metadata`.
 *   2. Give it fields such as title and description.
 *   3. Next.js turns it into <title> and <meta> tags in the <head>.
 * EDGE CASES: `metadata` only works in server components; "use client" files cannot export it.
 */

// STEP 1: the export name must be exactly `metadata`, and the value a plain object.
// COMMON MISTAKE: writing `const metadata = ...` without `export`, so Next.js never sees it.
// INTERVIEW TIP: if the values never change per request, prefer this static object over a function.
export const metadata = {
  title: "About us",
  description: "Who we are and what we build.",
};

export default function AboutPage() {
  return <h1>About us</h1>;
}
