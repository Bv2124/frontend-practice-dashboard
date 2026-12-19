# SSR vs SSG vs ISR vs CSR comparison table

**The four strategies differ in when and where the HTML is produced: at build time (SSG), on every request (SSR), at build time and refreshed in the background (ISR), or in the browser (CSR).** The trade off is freshness against speed and cost.

## Analogy
A **bakery**. SSG is bread baked in the morning and put on the shelf. SSR is a sandwich made fresh for each customer. ISR is the shelf bread that is replaced with a fresh batch every hour. CSR hands over the ingredients and the customer cooks at home.

## Comparison table

| | SSG (static) | SSR (dynamic) | ISR | CSR |
|---|---|---|---|---|
| HTML created | at build time | on each request on the server | at build, then regenerated after a time or on demand | in the browser, after JS loads |
| Data freshness | as old as the last build | always fresh | stale for up to `revalidate` seconds, or fresh after `revalidatePath` or `revalidateTag` | fresh on every client fetch |
| First byte (TTFB) | fastest (CDN file) | slower (server work per request) | fastest (CDN file) | fast shell, content comes later |
| SEO | excellent | excellent | excellent | weaker, content needs JS |
| Server cost | lowest | highest | low | low (API cost moves to the client) |
| Personalized data | no | yes (cookies, headers) | no | yes |
| Best for | docs, marketing, blog | dashboards, search results, per user pages | catalogues, news, product pages | widgets, charts, after login screens |

## How it works in the App Router
There is no `getStaticProps` or `getServerSideProps` any more. The rendering mode follows from what the route does:

- **Static (SSG)**: a Server Component that only uses cached or build time data is prerendered at build.
- **Dynamic (SSR)**: using request data (`cookies()`, `headers()`, `searchParams`), `fetch(url, { cache: "no-store" })` or `export const dynamic = "force-dynamic"` makes the route render per request.
- **ISR**: `export const revalidate = 3600` for a route, or `fetch(url, { next: { revalidate: 3600 } })`. Use `generateStaticParams` to prebuild dynamic paths. On demand: `revalidatePath` or `revalidateTag`.
- **CSR**: a Client Component (`"use client"`) that fetches in `useEffect` or with a library such as TanStack Query. The server still prerenders its initial shell.
- Newer Next.js versions combine these in one page with **Partial Prerendering** (Cache Components): a static shell is served instantly and dynamic parts stream in through `Suspense`. Defaults for caching changed between Next.js 14, 15 and 16, so check the docs of your version.

```mermaid
flowchart TD
  A[Does the page need per user or per request data?] -->|Yes| B[SSR or dynamic parts in Suspense]
  A -->|No| C[Does the data change often?]
  C -->|Rarely| D[SSG]
  C -->|Sometimes| E[ISR with revalidate]
  B --> F[Interactive widgets: CSR inside Client Components]
```

## Answers for the five pages
1. About us: **SSG**, nothing to configure.
2. Blog with 5,000 posts: **SSG with `generateStaticParams`** (prebuild the popular ones), or ISR plus on demand `revalidateTag` when a post is edited.
3. Product page: **ISR** (`revalidate = 300`) or on demand revalidation when the price changes.
4. Dashboard: **SSR** (it reads cookies) with `Suspense` for slow parts, or CSR for fully client driven screens.
5. Live chat: **CSR** (Client Component with a WebSocket).

## What to say in the interview
"I choose per page. Content that rarely changes is static. Content that changes occasionally uses ISR, with time based or on demand revalidation. Personalized pages are rendered dynamically, and highly interactive parts are Client Components. In the App Router the mode is a result of what the route reads, so I check the build output to see which routes are static or dynamic."

## Common mistakes
- Saying SSR is always better for SEO. Static pages are just as good and faster.
- Making a whole page dynamic because one small widget needs cookies. Isolate it in `Suspense`.
- Treating ISR as real time. Data is stale until revalidation.
- Using CSR for content that search engines should index.
- Forgetting that a route using `cookies()` or `headers()` is dynamic.

## Common follow-up questions
- What does `generateStaticParams` do?
- How does stale while revalidate work in ISR?
- How do you see which routes are static? (the table printed by `next build`)
- How does a CDN cache each strategy?
