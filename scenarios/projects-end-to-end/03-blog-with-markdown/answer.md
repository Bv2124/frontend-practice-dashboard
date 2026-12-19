# Blog with dynamic routes and markdown

**A file-based blog** keeps each post as a markdown file and turns it into a page on demand. In Next.js, a `[slug]` folder is a **dynamic route** and a server component can read the file directly.

## Analogy
A library with a card catalogue. The **markdown files** are the books, the **slug** is the shelf number written on the card, and the **page component** is the librarian who fetches the book. Ask for a shelf that does not exist and the librarian says "not found", not "here is an empty page".

## Key points
- **Front matter** (a block between two `---` lines) holds metadata. Split it from the body with a small regex.
- The file name is the slug. `[slug]/page.js` receives it through `params`, which is a **Promise** in current Next.js (`const { slug } = await params`).
- Call **`notFound()`** for an unknown slug, so the user gets a real `404` status and the `not-found.js` page.
- **Server components** read the files directly: no `useEffect`, no loading spinner, almost no JavaScript sent to the browser.
- **`generateStaticParams`** lists the known slugs so a production build can pre-render every post. **`generateMetadata`** gives each post its own title and description.
- Render markdown into **React elements, not an HTML string**. React escapes text, so `<script>` in a post is shown as text. If you must use `dangerouslySetInnerHTML`, sanitise first.
- **Allow-list the slug** (`/^[a-z0-9-]+$/`) before touching the file system. This stops path traversal such as `../../secret`.
- Block unsafe link protocols. Only allow `http(s):`, `mailto:`, relative and `#` links.
- ISO dates (`2025-03-02`) sort correctly as plain strings. Format dates with a fixed time zone so the server and browser agree.

## What to say in the interview
"Posts are markdown files with front matter, and the file name is the slug. The home page is a server component that lists them. `/posts/[slug]` loads one file, awaits `params`, and calls `notFound()` if it is missing. I validate the slug with an allow-list so a URL cannot escape the content folder. I wrote a tiny markdown renderer that builds React elements, so it is safe from XSS by default, but in production I would use `marked`, `markdown-it` or MDX with sanitising. For scale I would pre-render with `generateStaticParams`, cache the list, and add search."

## Common mistakes
- Forgetting to `await params`.
- Building a file path from the URL without validating it (path traversal).
- Rendering markdown to an HTML string and injecting it without sanitising (XSS).
- Returning an empty page with status `200` for a missing post instead of a `404`.
- Fetching the list in a `useEffect` when a server component could read it directly.
- Awaiting independent loads one after the other instead of `Promise.all`.
- Sorting dates as locale strings instead of ISO strings.

## Common follow-up questions
- What is the difference between static generation, server rendering and incremental regeneration for this blog?
- How would you add MDX so posts can contain React components?
- How would you add full-text search or an RSS feed?
- How would you add draft posts that only show in development?
- How would you move from files to a headless CMS or a database?
